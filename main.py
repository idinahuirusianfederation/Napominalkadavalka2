import asyncio
import hashlib
import hmac
import json
import os
import sqlite3
import time
from contextlib import asynccontextmanager
from datetime import datetime, timedelta
from pathlib import Path
from urllib.parse import parse_qsl
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

import httpx
from fastapi import FastAPI, Header, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent
DB_PATH = Path(os.getenv("DB_PATH", str(ROOT / "dailybook.db")))
BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN", "").strip()
APP_URL = os.getenv("MINI_APP_URL", "https://napominalkadalavalka2.onrender.com").strip().rstrip("/")


def db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with db() as conn:
        conn.execute("""CREATE TABLE IF NOT EXISTS schedule_tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            title TEXT NOT NULL,
            task_time TEXT NOT NULL,
            days TEXT NOT NULL,
            lead_minutes INTEGER NOT NULL DEFAULT 0,
            timezone TEXT NOT NULL DEFAULT 'UTC',
            enabled INTEGER NOT NULL DEFAULT 1,
            last_sent_key TEXT
        )""")


def validate_init_data(init_data: str) -> str:
    if not BOT_TOKEN:
        raise HTTPException(503, "Бот ещё не настроен на сервере")
    if not init_data:
        raise HTTPException(401, "Открой Mini App через Telegram")
    values = dict(parse_qsl(init_data, keep_blank_values=True))
    received_hash = values.pop("hash", None)
    if not received_hash:
        raise HTTPException(401, "Не удалось проверить Telegram")
    try:
        auth_date = int(values.get("auth_date", "0"))
    except ValueError:
        auth_date = 0
    if not auth_date or abs(time.time() - auth_date) > 86400:
        raise HTTPException(401, "Сеанс Telegram устарел. Закрой и заново открой Mini App.")
    data_check_string = "\n".join(f"{k}={v}" for k, v in sorted(values.items()))
    secret_key = hmac.new(b"WebAppData", BOT_TOKEN.encode(), hashlib.sha256).digest()
    calculated = hmac.new(secret_key, data_check_string.encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(calculated, received_hash):
        raise HTTPException(401, "Проверка Telegram не пройдена")
    try:
        user = json.loads(values["user"])
        return str(user["id"])
    except (KeyError, ValueError, TypeError):
        raise HTTPException(401, "В данных Telegram нет пользователя")


class TaskIn(BaseModel):
    title: str = Field(min_length=1, max_length=100)
    task_time: str = Field(pattern=r"^([01]\d|2[0-3]):[0-5]\d$")
    days: list[int] = Field(min_length=1, max_length=7)
    lead_minutes: int = Field(default=0, ge=0, le=120)
    timezone: str = Field(default="UTC", max_length=64)


async def telegram_call(client: httpx.AsyncClient, method: str, payload: dict):
    if not BOT_TOKEN:
        return None
    response = await client.post(f"https://api.telegram.org/bot{BOT_TOKEN}/{method}", json=payload, timeout=15)
    response.raise_for_status()
    data = response.json()
    if not data.get("ok"):
        raise RuntimeError(data.get("description", "Telegram API error"))
    return data.get("result")


async def reminder_loop():
    if not BOT_TOKEN:
        return
    async with httpx.AsyncClient() as client:
        while True:
            try:
                with db() as conn:
                    rows = conn.execute("SELECT * FROM schedule_tasks WHERE enabled=1").fetchall()
                    for row in rows:
                        try:
                            tz = ZoneInfo(row["timezone"])
                        except ZoneInfoNotFoundError:
                            tz = ZoneInfo("UTC")
                        now = datetime.now(tz)
                        days = json.loads(row["days"])
                        if now.weekday() not in days:
                            continue
                        hh, mm = map(int, row["task_time"].split(":"))
                        due = now.replace(hour=hh, minute=mm, second=0, microsecond=0) - timedelta(minutes=row["lead_minutes"])
                        # Send once during the due minute, with a small grace period for scheduler delays.
                        if due <= now < due + timedelta(minutes=2):
                            sent_key = f"{now.date().isoformat()}:{row['task_time']}"
                            if row["last_sent_key"] == sent_key:
                                continue
                            text = f"🔔 Напоминание из Ежедневника\n\nПора: {row['title']}\nВремя по расписанию: {row['task_time']}"
                            await telegram_call(client, "sendMessage", {"chat_id": int(row["user_id"]), "text": text})
                            conn.execute("UPDATE schedule_tasks SET last_sent_key=? WHERE id=?", (sent_key, row["id"]))
                            conn.commit()
            except Exception as exc:
                print(f"Reminder loop error: {exc}", flush=True)
            await asyncio.sleep(20)


async def bot_poll_loop():
    if not BOT_TOKEN:
        return
    offset = None
    async with httpx.AsyncClient() as client:
        while True:
            try:
                params = {"timeout": 25}
                if offset is not None:
                    params["offset"] = offset
                response = await client.get(f"https://api.telegram.org/bot{BOT_TOKEN}/getUpdates", params=params, timeout=35)
                data = response.json()
                if data.get("ok"):
                    for update in data.get("result", []):
                        offset = update["update_id"] + 1
                        message = update.get("message") or {}
                        chat = message.get("chat") or {}
                        if chat.get("type") == "private" and (message.get("text") or "").split(" ")[0] == "/start":
                            await telegram_call(client, "sendMessage", {
                                "chat_id": chat["id"],
                                "text": "Привет! Это твой Ежедневник. Нажми кнопку ниже, чтобы открыть приложение и настроить свой день.",
                                "reply_markup": {
                                    "inline_keyboard": [[{
                                        "text": "Открыть Ежедневник",
                                        "web_app": {"url": APP_URL}
                                    }]]
                                }
                            })
            except Exception as exc:
                print(f"Bot polling error: {exc}", flush=True)
                await asyncio.sleep(5)


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    tasks = []
    if BOT_TOKEN:
        # Добавляем постоянную кнопку Mini App в меню чата бота.
        try:
            async with httpx.AsyncClient() as client:
                await telegram_call(client, "setChatMenuButton", {
                    "menu_button": {
                        "type": "web_app",
                        "text": "Открыть Ежедневник",
                        "web_app": {"url": APP_URL}
                    }
                })
            print("Telegram Mini App menu button configured", flush=True)
        except Exception as exc:
            print(f"Could not configure Telegram menu button: {exc}", flush=True)
        tasks = [asyncio.create_task(reminder_loop()), asyncio.create_task(bot_poll_loop())]
    yield
    for task in tasks:
        task.cancel()
    if tasks:
        await asyncio.gather(*tasks, return_exceptions=True)


app = FastAPI(title="Ежедневник Mini App", lifespan=lifespan)
app.mount("/static", StaticFiles(directory=ROOT / "static"), name="static")


@app.get("/")
async def index():
    return FileResponse(ROOT / "index.html")


@app.get("/health")
async def health():
    return {"status": "ok", "telegram_configured": bool(BOT_TOKEN)}


@app.get("/api/schedule")
async def get_schedule(x_telegram_init_data: str = Header(default="")):
    user_id = validate_init_data(x_telegram_init_data)
    with db() as conn:
        rows = conn.execute("SELECT * FROM schedule_tasks WHERE user_id=? ORDER BY task_time", (user_id,)).fetchall()
    return [{"id": r["id"], "title": r["title"], "task_time": r["task_time"], "days": json.loads(r["days"]), "lead_minutes": r["lead_minutes"], "timezone": r["timezone"], "enabled": bool(r["enabled"])} for r in rows]


@app.post("/api/schedule")
async def create_schedule(task: TaskIn, x_telegram_init_data: str = Header(default="")):
    user_id = validate_init_data(x_telegram_init_data)
    if any(day < 0 or day > 6 for day in task.days):
        raise HTTPException(422, "Некорректный день недели")
    try:
        ZoneInfo(task.timezone)
    except ZoneInfoNotFoundError:
        raise HTTPException(422, "Неизвестный часовой пояс")
    title = task.title.strip()
    if not title:
        raise HTTPException(422, "Название задачи не может быть пустым")
    with db() as conn:
        cur = conn.execute("INSERT INTO schedule_tasks(user_id,title,task_time,days,lead_minutes,timezone) VALUES(?,?,?,?,?,?)", (user_id, title, task.task_time, json.dumps(sorted(set(task.days))), task.lead_minutes, task.timezone))
        task_id = cur.lastrowid
    return {"id": task_id, "ok": True}


@app.delete("/api/schedule/{task_id}")
async def delete_schedule(task_id: int, x_telegram_init_data: str = Header(default="")):
    user_id = validate_init_data(x_telegram_init_data)
    with db() as conn:
        cur = conn.execute("DELETE FROM schedule_tasks WHERE id=? AND user_id=?", (task_id, user_id))
    if cur.rowcount == 0:
        raise HTTPException(404, "Задача не найдена")
    return {"ok": True}
