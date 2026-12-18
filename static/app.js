(() => {
  const $ = (id) => document.getElementById(id);
  const tg = window.Telegram?.WebApp;
  const today = () => new Date().toLocaleDateString('sv-SE');
  const dateObj = (s) => new Date(`${s}T12:00:00`);
  const translations = {
    ru: {
      appTitle:'Ежедневник — твой день под контролем',brandMark:'Знак Ежедневника',chartLabel:'График выполнения целей за неделю',hello:'Привет',goodMorning:'Доброе утро',goodAfternoon:'Добрый день',goodEvening:'Добрый вечер',calendarTitle:'Календарь активности',calendarHint:'Дни, когда ты отмечал выполнение целей',achievementsTitle:'Твои достижения',achievementUnlocked:'Новое достижение',languageRu:'Русский',languageEn:'English',brandCaption:'твой день под контролем',home:'Главная',goalsNav:'Цели',statsNav:'Статистика',notesNav:'Заметки',settingsNav:'Настройки',
      scheduleNav:'Распорядок',scheduleEyebrow:'ПЛАНИРУЙ СВОЙ ДЕНЬ',scheduleTitle:'Распорядок',scheduleAdd:'＋ Добавить',scheduleIntroTitle:'Твой день по времени',scheduleIntroText:'Создавай задачи и получай напоминания прямо в Telegram.',scheduleLoading:'Загружаем распорядок…',scheduleStartBot:'Чтобы получать сообщения, сначала открой чат с ботом и нажми «Запустить».',scheduleNewTask:'НОВАЯ ЗАДАЧА',scheduleAddTitle:'Добавить в распорядок',scheduleTaskPrompt:'Что нужно сделать?',scheduleTaskPlaceholder:'Например, позаниматься математикой',scheduleTimeLabel:'Время',scheduleRepeat:'Повторять в дни',scheduleMon:'Пн',scheduleTue:'Вт',scheduleWed:'Ср',scheduleThu:'Чт',scheduleFri:'Пт',scheduleSat:'Сб',scheduleSun:'Вс',scheduleReminderLead:'Напомнить заранее',scheduleExact:'Ровно в это время',schedule5:'За 5 минут',schedule10:'За 10 минут',schedule15:'За 15 минут',schedule30:'За 30 минут',schedule60:'За 1 час',scheduleSave:'Сохранить задачу',scheduleEmpty:'Пока нет задач. Нажми «Добавить» и создай свой первый пункт распорядка.',scheduleOpenTelegram:'Открой Mini App через Telegram, чтобы задачи сохранялись и бот мог отправлять тебе сообщения.',scheduleTelegramOnly:'Распорядок доступен после открытия приложения через Telegram.',scheduleTimezone:'Часовой пояс определяется автоматически. Уведомления приходят в чат с ботом.',scheduleLoadError:'Не удалось загрузить распорядок. Проверь, что бот настроен и ты открыл приложение из Telegram.',scheduleNoReminder:'без предварительного напоминания',scheduleMinutes:'за {n} мин',scheduleDeleted:'Задача удалена',scheduleAdded:'Задача добавлена в распорядок',scheduleChooseDay:'Выбери хотя бы один день недели',scheduleRequestError:'Не удалось выполнить запрос',scheduleDelete:'Удалить задачу',personalize:'ПОД СЕБЯ',settings:'Настройки',appearance:'Внешний вид',appearanceHint:'Выбери настроение приложения',themeViolet:'Фиолетовая',themeCurrent:'Текущая',themeMono:'Чёрно-белая',themeRed:'Чёрно-красная',themeOcean:'Океан',themeForest:'Лесная',themeSunset:'Закат',language:'Язык',languageHint:'Язык интерфейса',yourSpace:'Твоё пространство',settingsTip:'Настройки сохраняются на этом устройстве. Можно менять оформление и язык в любой момент.',
      today:'ТВОЙ ПЛАН НА СЕГОДНЯ',newDay:'новый день',focus:'ТВОЙ ФОКУС',myGoals:'Мои цели',statistics:'Статистика',notesTitle:'Заметки и планы',add:'＋ Добавить',write:'＋ Записать',progress:'ТВОЙ ПРОГРЕСС',done:'выполнено',streak:'дней подряд',streakHint:'Твоя серия выполнения целей',best:'ЛУЧШАЯ',reminder:'НЕБОЛЬШОЕ НАПОМИНАНИЕ',week:'7 дней',weekDone:'выполнено за неделю',goalsClosed:'целей закрыто',completedGoals:'Выполненные цели',emptyGoals:'Пока нет целей. Добавь первую — и начни свой план.',emptyNotes:'Здесь будут твои заметки и важные дела.',remaining:'цели осталось',activeNotes:'активных заметок',smallStep:'Маленький шаг сегодня',stepHint:'Выбери одну задачу и удели ей 10 минут.',rhythm:'ТВОЙ РИТМ',dayFocus:'День в фокусе',statsKicker:'НЕБОЛЬШИЕ ШАГИ — БОЛЬШОЙ РЕЗУЛЬТАТ',remember:'ЧТОБЫ НИЧЕГО НЕ ЗАБЫТЬ',
      newHabit:'НОВАЯ ПРИВЫЧКА',addGoalTitle:'Добавить цель',goalName:'Название цели',goalPlaceholder:'Например, прочитать 20 страниц',category:'Категория',catStudy:'Учёба',catSport:'Спорт',catHealth:'Здоровье',catRest:'Отдых',catOther:'Другое',addGoal:'Добавить цель',quickNote:'БЫСТРАЯ ЗАПИСЬ',newNote:'Новая заметка',notePrompt:'О чём нужно помнить?',notePlaceholder:'Напиши своё дело...',remindOptional:'Напомнить (необязательно)',saveNote:'Сохранить заметку',profile:'Профиль',uploadAvatar:'＋ Загрузить аватарку',profileInfo:'Аватар и данные демо-версии сохраняются в памяти браузера на этом устройстве.',resetDemo:'Сбросить демо-данные',
      todayShort:'сегодня',noReminder:'Без напоминания',doneAll:'Все цели на сегодня выполнены. Отличная работа!',remainingText:'Ещё {n} {word} — ты справишься',addFirst:'Добавь первую цель и начни свой день',goalWord1:'цель',goalWord2:'цели',goalWord5:'целей',
      toastUndo:'Отметка отменена',toastDone:'Отлично! Цель выполнена ✨',toastGoalDeleted:'Цель удалена',toastGoalAdded:'Новая цель добавлена',toastNoteDeleted:'Заметка удалена',toastNoteSaved:'Заметка сохранена',toastNoteReminder:'Заметка сохранена. Напоминание добавлено',toastChooseImage:'Выбери изображение',toastImageSize:'Выбери фото размером до 3 МБ',toastAvatar:'Аватарка обновлена ✨',toastReset:'Демо-данные сброшены',toastTheme:'Тема обновлена',toastLanguage:'Язык изменён',
      confirmReset:'Удалить все демо-данные на этом устройстве?',confirmDeleteGoal:'Точно ли вы хотите удалить эту цель?',confirmAction:'ПОДТВЕРЖДЕНИЕ',areYouSure:'Вы уверены?',cancel:'Отмена',confirm:'Подтвердить',ariaDeleteGoal:'Удалить цель',ariaUndo:'Отменить выполнение',ariaCheck:'Отметить выполненной',ariaDeleteNote:'Удалить заметку',ariaProfile:'Профиль',ariaClose:'Закрыть',ariaOtherQuote:'Другая мысль',
      dayNames:['вс','пн','вт','ср','чт','пт','сб'],hello:'Привет'
    },
    en: {
      appTitle:'Daily Planner — your day, under control',brandMark:'Daily Planner mark',chartLabel:'Weekly goal completion chart',hello:'Hello',goodMorning:'Good morning',goodAfternoon:'Good afternoon',goodEvening:'Good evening',calendarTitle:'Activity calendar',calendarHint:'Days when you checked off goals',achievementsTitle:'Your achievements',achievementUnlocked:'Achievement unlocked',languageRu:'Русский',languageEn:'English',brandCaption:'your day, under control',home:'Home',goalsNav:'Goals',statsNav:'Statistics',notesNav:'Notes',settingsNav:'Settings',
      scheduleNav:'Schedule',scheduleEyebrow:'PLAN YOUR DAY',scheduleTitle:'Daily schedule',scheduleAdd:'＋ Add',scheduleIntroTitle:'Your day, by time',scheduleIntroText:'Create tasks and get reminders right in Telegram.',scheduleLoading:'Loading schedule…',scheduleStartBot:'To receive messages, open the bot chat first and tap “Start”.',scheduleNewTask:'NEW TASK',scheduleAddTitle:'Add to schedule',scheduleTaskPrompt:'What do you need to do?',scheduleTaskPlaceholder:'For example, study maths',scheduleTimeLabel:'Time',scheduleRepeat:'Repeat on',scheduleMon:'Mon',scheduleTue:'Tue',scheduleWed:'Wed',scheduleThu:'Thu',scheduleFri:'Fri',scheduleSat:'Sat',scheduleSun:'Sun',scheduleReminderLead:'Remind me in advance',scheduleExact:'At this time',schedule5:'5 minutes before',schedule10:'10 minutes before',schedule15:'15 minutes before',schedule30:'30 minutes before',schedule60:'1 hour before',scheduleSave:'Save task',scheduleEmpty:'No tasks yet. Tap “Add” to create your first schedule item.',scheduleOpenTelegram:'Open the Mini App through Telegram so your tasks can be saved and the bot can message you.',scheduleTelegramOnly:'The schedule is available after opening the app through Telegram.',scheduleTimezone:'Your time zone is detected automatically. Notifications arrive in your bot chat.',scheduleLoadError:'Could not load the schedule. Check that the bot is configured and that you opened the app from Telegram.',scheduleNoReminder:'no advance reminder',scheduleMinutes:'{n} min before',scheduleDeleted:'Task deleted',scheduleAdded:'Task added to your schedule',scheduleChooseDay:'Choose at least one day of the week',scheduleRequestError:'The request could not be completed',scheduleDelete:'Delete task',personalize:'PERSONALIZE',settings:'Settings',appearance:'Appearance',appearanceHint:'Choose your app mood',themeViolet:'Violet',themeCurrent:'Current',themeMono:'Black & white',themeRed:'Black & red',themeOcean:'Ocean',themeForest:'Forest',themeSunset:'Sunset',language:'Language',languageHint:'Interface language',yourSpace:'Your space',settingsTip:'Settings are saved on this device. Change the look and language anytime.',
      today:'YOUR PLAN FOR TODAY',newDay:'new day',focus:'YOUR FOCUS',myGoals:'My goals',statistics:'Statistics',notesTitle:'Notes & plans',add:'＋ Add',write:'＋ Write',progress:'YOUR PROGRESS',done:'completed',streak:'day streak',streakHint:'Your goal completion streak',best:'BEST',reminder:'A LITTLE REMINDER',week:'7 days',weekDone:'completed this week',goalsClosed:'goals completed',completedGoals:'Completed goals',emptyGoals:'No goals yet. Add your first one to start your plan.',emptyNotes:'Your notes and important tasks will appear here.',remaining:'goals left',activeNotes:'active notes',smallStep:'One small step today',stepHint:'Choose one task and spend 10 minutes on it.',rhythm:'YOUR RHYTHM',dayFocus:'Day in focus',statsKicker:'SMALL STEPS — BIG RESULTS',remember:'SO YOU DON’T FORGET',
      newHabit:'NEW HABIT',addGoalTitle:'Add a goal',goalName:'Goal name',goalPlaceholder:'For example, read 20 pages',category:'Category',catStudy:'Study',catSport:'Sport',catHealth:'Health',catRest:'Rest',catOther:'Other',addGoal:'Add goal',quickNote:'QUICK NOTE',newNote:'New note',notePrompt:'What do you need to remember?',notePlaceholder:'Write down a task...',remindOptional:'Reminder (optional)',saveNote:'Save note',profile:'Profile',uploadAvatar:'＋ Upload avatar',profileInfo:'Your avatar and demo data are saved in this browser on this device.',resetDemo:'Reset demo data',
      todayShort:'today',noReminder:'No reminder',doneAll:'All goals for today are complete. Great work!',remainingText:'{n} {word} left — you can do it',addFirst:'Add your first goal and start your day',goalWord1:'goal',goalWord2:'goals',goalWord5:'goals',
      toastUndo:'Completion undone',toastDone:'Great! Goal completed ✨',toastGoalDeleted:'Goal deleted',toastGoalAdded:'New goal added',toastNoteDeleted:'Note deleted',toastNoteSaved:'Note saved',toastNoteReminder:'Note saved. Reminder added',toastChooseImage:'Choose an image',toastImageSize:'Choose an image up to 3 MB',toastAvatar:'Avatar updated ✨',toastReset:'Demo data reset',toastTheme:'Theme updated',toastLanguage:'Language changed',
      confirmReset:'Delete all demo data on this device?',confirmDeleteGoal:'Are you sure you want to delete this goal?',confirmAction:'CONFIRMATION',areYouSure:'Are you sure?',cancel:'Cancel',confirm:'Confirm',ariaDeleteGoal:'Delete goal',ariaUndo:'Undo completion',ariaCheck:'Mark as complete',ariaDeleteNote:'Delete note',ariaProfile:'Profile',ariaClose:'Close',ariaOtherQuote:'Another thought',
      dayNames:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],hello:'Hello'
    }
  };
  const tr = (key) => translations[state.language]?.[key] ?? translations.ru[key] ?? key;
  const categories = {
    study:{key:'catStudy',icon:'📚',bg:'#302b4a'}, sport:{key:'catSport',icon:'🏃',bg:'#3a2b31'},
    health:{key:'catHealth',icon:'💧',bg:'#243a42'}, rest:{key:'catRest',icon:'🌙',bg:'#30304a'}, other:{key:'catOther',icon:'✦',bg:'#3a3150'}
  };
  const quotes = {
    ru:['Не обязательно делать всё идеально. Главное — продолжать.','Большие перемены начинаются с маленьких действий.','Сегодняшний шаг — уже движение вперёд.','Не сравнивай свой путь с чужим. Сосредоточься на своём.','Если день пошёл не по плану, можно начать заново прямо сейчас.'],
    en:['You do not have to do everything perfectly. Just keep going.','Big changes begin with small actions.','Today’s step is already progress.','Do not compare your path with someone else’s. Focus on yours.','If the day does not go as planned, you can start again now.']
  };
  const initial = [];
  const load = () => { try { return JSON.parse(localStorage.getItem('dailybook_v1')) || null; } catch { return null; } };
  let state = load() || {goals:[],checks:{},notes:[],history:{},bestStreak:0,earnedAchievements:[],profileAvatar:null,theme:'violet',language:'ru'};
  state.profileAvatar ??= null; state.theme ||= 'violet'; state.language ||= 'ru'; state.earnedAchievements ||= [];
  const legacySeeds = ['Заняться спортом','Позаниматься учёбой','Выпить достаточно воды','Лечь спать вовремя'];
  const beforeMigration = state.goals.length;
  state.goals = state.goals.filter(g => !legacySeeds.includes(g.title));
  if (state.goals.length !== beforeMigration) localStorage.setItem('dailybook_v1', JSON.stringify(state));
  let quoteIndex = Math.floor(Math.random()*quotes.ru.length);
  const save = () => localStorage.setItem('dailybook_v1',JSON.stringify(state));
  const checkedToday = id => Boolean(state.checks[today()]?.includes(id));
  const completed = () => state.goals.filter(g=>checkedToday(g.id)).length;
  const pluralGoal = n => state.language==='en' ? (n===1?tr('goalWord1'):tr('goalWord2')) : (n%10===1&&n%100!==11?tr('goalWord1'):n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?tr('goalWord2'):tr('goalWord5'));
  const toast = message => { const el=$('toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2300); };
  // Серия считается по сохранённой истории отметок, а не по текущему списку целей.
  // Поэтому удаление цели не стирает уже заработанный прогресс за прошлые дни.
  const getStreak = () => { let count=0,d=dateObj(today()); const daysWithProgress=new Set(Object.entries(state.checks||{}).filter(([,ids])=>Array.isArray(ids)&&ids.length>0).map(([day])=>day)); while(daysWithProgress.has(d.toLocaleDateString('sv-SE'))){count++;d.setDate(d.getDate()-1);} return count; };
  const updateBest = () => { state.bestStreak=Math.max(state.bestStreak||0,getStreak()); };
  function applyPreferences(){
    document.documentElement.dataset.theme=state.theme; document.documentElement.lang=state.language;
    document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(translations[state.language][key])el.textContent=tr(key);});
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>el.placeholder=tr(el.dataset.i18nPlaceholder));
    document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',tr(el.dataset.i18nAria)));
    document.title=tr('appTitle');
    $('dateLabel').textContent=new Intl.DateTimeFormat(state.language==='en'?'en-GB':'ru-RU',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
    document.querySelectorAll('[data-language]').forEach(b=>b.classList.toggle('selected',b.dataset.language===state.language));
    document.querySelectorAll('[data-theme-choice]').forEach(b=>b.classList.toggle('selected',b.dataset.themeChoice===state.theme));
    const hour=new Date().getHours(); const greetingKey=hour<12?'goodMorning':hour<18?'goodAfternoon':'goodEvening'; const helloNode=document.querySelector('[data-i18n="hello"]'); if(helloNode) helloNode.textContent=tr(greetingKey); $('userName').textContent=tg?.initDataUnsafe?.user?.first_name || (state.language==='en'?'friend':'друг');
    $('todayLabel').textContent=tr('today'); $('motivationText').textContent=quotes[state.language][quoteIndex%quotes[state.language].length];
    render();
  }
  function renderGoals(){
    const root=$('goalsList');root.innerHTML='';
    if(!state.goals.length){root.innerHTML=`<div class="empty-state">${tr('emptyGoals')}</div>`;return;}
    state.goals.forEach(g=>{
      const c=categories[g.category]||categories.other,done=checkedToday(g.id);
      const item=document.createElement('div');item.className='goal-item'+(done?' done goal-completed-pop':'');
      item.innerHTML=`<div class="goal-icon" style="background:${c.bg}">${c.icon}</div><div class="goal-info"><strong></strong><small>${tr(c.key)} · ${tr('todayShort')}</small></div><button class="delete-goal" aria-label="${tr('ariaDeleteGoal')}">×</button><button class="goal-check" aria-label="${done?tr('ariaUndo'):tr('ariaCheck')}">${done?'✓':''}</button>`;
      item.querySelector('.goal-info strong').textContent=state.language==='en'&&g.titleEn?g.titleEn:g.title;
      item.querySelector('.goal-check').addEventListener('click',()=>{state.checks[today()] ||= [];const arr=state.checks[today()];if(arr.includes(g.id)){state.checks[today()]=arr.filter(x=>x!==g.id);toast(tr('toastUndo'));}else{arr.push(g.id);toast(tr('toastDone'));}updateBest();save();render();checkAchievements();});
      item.querySelector('.delete-goal').addEventListener('click',()=>showConfirm(tr('confirmDeleteGoal'),()=>{state.goals=state.goals.filter(x=>x.id!==g.id);save();render();toast(tr('toastGoalDeleted'));}));root.appendChild(item);
    });
  }
  function renderNotes(){
    const root=$('notesList');root.innerHTML='';if(!state.notes.length){root.innerHTML=`<div class="empty-state">${tr('emptyNotes')}</div>`;return;}
    [...state.notes].reverse().forEach(n=>{const el=document.createElement('div');el.className='note-item';const when=n.when?new Date(n.when).toLocaleString(state.language==='en'?'en-GB':'ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):tr('noReminder');el.innerHTML=`<div class="note-icon">☷</div><div class="note-text"><strong></strong><small></small></div><button class="note-delete" aria-label="${tr('ariaDeleteNote')}">×</button>`;el.querySelector('strong').textContent=n.title;el.querySelector('small').textContent=when;el.querySelector('button').addEventListener('click',()=>{state.notes=state.notes.filter(x=>x.id!==n.id);save();renderNotes();toast(tr('toastNoteDeleted'));});root.appendChild(el);});
  }
  const achievementDefs = [
    {id:'first_goal',icon:'✦',ru:'Первый шаг',en:'First step',ruHint:'Создай свою первую цель',enHint:'Create your first goal',test:()=>state.goals.length>0},
    {id:'first_done',icon:'✓',ru:'Маленькая победа',en:'Small win',ruHint:'Выполни первую цель',enHint:'Complete your first goal',test:()=>Object.values(state.checks).some(a=>a.length>0)},
    {id:'three_days',icon:'🔥',ru:'Триумф постоянства',en:'Three-day streak',ruHint:'Будь активен 3 дня подряд',enHint:'Be active 3 days in a row',test:()=>activeStreak()>=3},
    {id:'seven_days',icon:'🌿',ru:'Неделя в деле',en:'A week in motion',ruHint:'Отметь цели в течение 7 разных дней',enHint:'Check off goals on 7 different days',test:()=>activeDays().length>=7},
    {id:'twenty_five',icon:'🏆',ru:'Большой результат',en:'Big result',ruHint:'Выполни 25 целей',enHint:'Complete 25 goals',test:()=>Object.values(state.checks).reduce((n,a)=>n+a.length,0)>=25}
  ];
  const activeDays=()=>Object.keys(state.checks).filter(k=>(state.checks[k]||[]).length>0).sort();
  function activeStreak(){let n=0,d=dateObj(today()),days=new Set(activeDays());while(days.has(d.toLocaleDateString('sv-SE'))){n++;d.setDate(d.getDate()-1);}return n;}
  function checkAchievements(){state.earnedAchievements ||= [];achievementDefs.forEach(a=>{if(!state.earnedAchievements.includes(a.id)&&a.test()){state.earnedAchievements.push(a.id);save();toast(`${tr('achievementUnlocked')}: ${state.language==='en'?a.en:a.ru} ${a.icon}`);}});renderAchievements();}
  function renderAchievements(){const root=$('achievementsGrid');if(!root)return;root.innerHTML='';achievementDefs.forEach(a=>{const earned=(state.earnedAchievements||[]).includes(a.id);const el=document.createElement('article');el.className='achievement-item'+(earned?' earned':' locked');el.innerHTML=`<span class="achievement-icon">${a.icon}</span><div><strong></strong><small></small></div><span class="achievement-state">${earned?'✓':'·'}</span>`;el.querySelector('strong').textContent=state.language==='en'?a.en:a.ru;el.querySelector('small').textContent=state.language==='en'?a.enHint:a.ruHint;root.appendChild(el);});}
  function renderActivityCalendar(){const root=$('activityCalendar');if(!root)return;const days=state.language==='en'?['M','T','W','T','F','S','S']:['П','В','С','Ч','П','С','В'];const labels=days.map(x=>`<span class="calendar-weekday">${x}</span>`).join('');const end=dateObj(today());const start=new Date(end);start.setDate(end.getDate()-27);const cells=[];for(let i=0;i<28;i++){const d=new Date(start);d.setDate(start.getDate()+i);const key=d.toLocaleDateString('sv-SE');const count=(state.checks[key]||[]).length;cells.push(`<span class="calendar-day ${count?'active':''}" title="${key}: ${count}">${d.getDate()}</span>`);}root.innerHTML=labels+cells.join('');}
  function renderStats(){
    const days=[];for(let i=6;i>=0;i--){const d=dateObj(today());d.setDate(d.getDate()-i);const key=d.toLocaleDateString('sv-SE');days.push({key,label:translations[state.language].dayNames[d.getDay()],done:(state.checks[key]||[]).length});}
    const possible=Math.max(1,state.goals.length*7),total=days.reduce((a,x)=>a+x.done,0);$('weekDone').textContent=total;$('weekPercent').textContent=Math.min(100,Math.round(total/possible*100))+'%';$('weekRange').textContent=days[0].key.slice(5).replace('-','.')+' — '+days[6].key.slice(5).replace('-','.');$('weekChart').innerHTML=days.map(d=>`<div class="chart-day"><div class="bar-track"><div class="bar-fill" style="height:${Math.min(100,d.done/Math.max(1,state.goals.length)*100)}%"></div></div><small>${d.label}</small></div>`).join('');renderActivityCalendar();renderAchievements();
  }
  function renderAvatar(){const initial=(tg?.initDataUnsafe?.user?.first_name||'U').slice(0,1).toUpperCase(),avatar=state.profileAvatar;$('profileButton').innerHTML=avatar?`<img src="${avatar}" alt="Avatar">`:`<span id="avatarInitial">${initial}</span>`;$('profilePreview').innerHTML=avatar?`<img src="${avatar}" alt="Avatar">`:initial;}
  function render(){
    const done=completed(),total=state.goals.length,pct=total?Math.round(done/total*100):0;$('progressPercent').textContent=pct;$('completedCount').textContent=`${done}/${total}`;$('progressRing').style.setProperty('--progress',pct);
    $('progressText').textContent=total?(pct===100?tr('doneAll'):tr('remainingText').replace('{n}',total-done).replace('{word}',pluralGoal(total-done))):tr('addFirst');
    const streak=getStreak();$('streakCount').textContent=streak;$('bestStreak').textContent=state.bestStreak||0;$('avatarStreak').textContent=streak;$('profileStreak').textContent=streak;
    renderAvatar();renderGoals();renderNotes();renderStats();$('homeRemaining').textContent=Math.max(0,total-done);$('homeNotes').textContent=state.notes.length;
  }
  // One animation path for every native dialog, including the schedule editor.
  const openDialog=id=>{
    const dialog=$(id);if(!dialog||dialog.open)return;
    dialog.classList.remove('closing','opening');
    dialog.showModal();
    // WAAPI is triggered explicitly after showModal(), so dynamically opened
    // dialogs behave consistently in Chromium and Telegram's WebView.
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof dialog.animate==='function'){
      dialog.animate([
        {opacity:0,transform:'translateY(14px) scale(.97)',filter:'blur(3px)'},
        {opacity:1,transform:'translateY(0) scale(1)',filter:'blur(0)'}
      ],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
    }
  };
  let confirmAction=null;
  function showConfirm(message,onAccept){$('confirmMessage').textContent=message;confirmAction=onAccept;openDialog('confirmDialog');}
  $('confirmAccept').addEventListener('click',()=>{const action=confirmAction;confirmAction=null;closeDialogSoft($('confirmDialog'));if(action)action();});
  $('confirmCancel').addEventListener('click',()=>{confirmAction=null;closeDialogSoft($('confirmDialog'));});
  document.querySelectorAll('[data-close-dialog]').forEach(button=>button.addEventListener('click',()=>{const dialog=button.closest('dialog');if(dialog=== $('confirmDialog'))confirmAction=null;closeDialogSoft(dialog);}));
  document.querySelectorAll('dialog.modal').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){if(dialog===$('confirmDialog'))confirmAction=null;closeDialogSoft(dialog);}}));
  document.querySelectorAll('dialog.modal').forEach(dialog=>dialog.addEventListener('cancel',event=>{event.preventDefault();if(dialog===$('confirmDialog'))confirmAction=null;closeDialogSoft(dialog);}));
  function closeDialogSoft(dialog){
    if(!dialog?.open)return;
    dialog.classList.remove('closing');
    const finish=()=>{dialog.classList.remove('closing');if(dialog.open)dialog.close();};
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof dialog.animate==='function'){
      const animation=dialog.animate([
        {opacity:1,transform:'translateY(0) scale(1)',filter:'blur(0)'},
        {opacity:0,transform:'translateY(8px) scale(.985)',filter:'blur(2px)'}
      ],{duration:220,easing:'ease-in',fill:'forwards'});
      animation.finished.then(finish).catch(finish);
    }else finish();
  }

  $('addGoalButton').addEventListener('click',()=>openDialog('goalDialog'));
  $('goalForm').addEventListener('submit',e=>{e.preventDefault();const title=$('goalTitle').value.trim();if(!title)return;state.goals.push({id:Date.now(),title,category:$('goalCategory').value});save();render();checkAchievements();closeDialogSoft($('goalDialog'));$('goalTitle').value='';toast(tr('toastGoalAdded'));});
  $('addNoteButton').addEventListener('click',()=>openDialog('noteDialog'));
  $('noteForm').addEventListener('submit',e=>{e.preventDefault();const title=$('noteTitle').value.trim();if(!title)return;const when=$('noteWhen').value;state.notes.push({id:Date.now(),title,when:when?new Date(when).toISOString():null,createdAt:new Date().toISOString()});save();renderNotes();closeDialogSoft($('noteDialog'));$('noteTitle').value='';$('noteWhen').value='';toast(when?tr('toastNoteReminder'):tr('toastNoteSaved'));});
  $('newQuoteButton').addEventListener('click',()=>{quoteIndex=(quoteIndex+1)%quotes.ru.length;$('motivationText').textContent=quotes[state.language][quoteIndex];});
  $('profileButton').addEventListener('click',()=>openDialog('profileDialog'));
  $('avatarUpload').addEventListener('change',e=>{const file=e.target.files?.[0];if(!file)return;if(!file.type.startsWith('image/')){toast(tr('toastChooseImage'));return;}if(file.size>3*1024*1024){toast(tr('toastImageSize'));return;}const reader=new FileReader();reader.onload=()=>{state.profileAvatar=reader.result;save();renderAvatar();toast(tr('toastAvatar'));};reader.readAsDataURL(file);});
  $('resetDemoButton').addEventListener('click',()=>showConfirm(tr('confirmReset'),()=>{localStorage.removeItem('dailybook_v1');state={goals:[],checks:{},notes:[],history:{},bestStreak:0,earnedAchievements:[],profileAvatar:null,theme:'violet',language:state.language};save();applyPreferences();toast(tr('toastReset'));}));
  document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x===btn));document.querySelectorAll('.page-view').forEach(page=>page.classList.toggle('active',page.id===`page-${btn.dataset.page}`));window.scrollTo({top:0,behavior:'smooth'});}));
  document.querySelectorAll('[data-theme-choice]').forEach(btn=>btn.addEventListener('click',()=>{state.theme=btn.dataset.themeChoice;save();applyPreferences();toast(tr('toastTheme'));}));
  document.querySelectorAll('[data-language]').forEach(btn=>btn.addEventListener('click',()=>{state.language=btn.dataset.language;save();applyPreferences();renderSchedule();loadSchedule();toast(tr('toastLanguage'));}));
  let scheduleItems = [];
  const weekdayKeys = ['scheduleMon','scheduleTue','scheduleWed','scheduleThu','scheduleFri','scheduleSat','scheduleSun'];
  const weekdayNames = () => weekdayKeys.map(key=>tr(key));
  async function scheduleRequest(url, options={}){
    const initData = tg?.initData || '';
    const response = await fetch(url, {...options, headers:{'Content-Type':'application/json','X-Telegram-Init-Data':initData,...(options.headers||{})}});
    const payload = await response.json().catch(()=>({}));
    if(!response.ok) throw new Error(state.language==='en' ? tr('scheduleRequestError') : (payload.detail || tr('scheduleRequestError')));
    return payload;
  }
  function renderSchedule(){
    const root=$('scheduleList'); if(!root)return; root.innerHTML='';
    if(!scheduleItems.length){root.innerHTML=`<div class="empty-state">${tr('scheduleEmpty')}</div>`;return;}
    scheduleItems.forEach(task=>{
      const item=document.createElement('article');item.className='schedule-item';
      const days=(task.days||[]).map(i=>weekdayNames()[i]).join(' · ');
      item.innerHTML=`<div class="schedule-time"></div><div class="schedule-info"><strong></strong><small></small></div><button class="schedule-delete" aria-label="${tr('scheduleDelete')}" title="${tr('scheduleDelete')}">×</button>`;
      item.querySelector('.schedule-time').textContent=task.task_time;
      item.querySelector('.schedule-info strong').textContent=task.title;
      item.querySelector('.schedule-info small').textContent=days+(task.lead_minutes?` · ${tr('scheduleMinutes').replace('{n}',task.lead_minutes)}`:` · ${tr('scheduleNoReminder')}`);
      item.querySelector('.schedule-delete').addEventListener('click',async()=>{try{await scheduleRequest(`/api/schedule/${task.id}`,{method:'DELETE'});scheduleItems=scheduleItems.filter(x=>x.id!==task.id);renderSchedule();toast(tr('scheduleDeleted'));}catch(e){toast(e.message);}});
      root.appendChild(item);
    });
  }
  async function loadSchedule(){
    const status=$('scheduleStatus');
    if(!tg?.initData){if(status)status.textContent=tr('scheduleOpenTelegram');if($('scheduleList'))$('scheduleList').innerHTML=`<div class="empty-state">${tr('scheduleTelegramOnly')}</div>`;return;}
    try{scheduleItems=await scheduleRequest('/api/schedule');renderSchedule();if(status)status.textContent=tr('scheduleTimezone');}
    catch(e){if(status)status.textContent=e.message;if($('scheduleList'))$('scheduleList').innerHTML=`<div class="empty-state">${tr('scheduleLoadError')}</div>`;}
  }
  $('addScheduleButton')?.addEventListener('click',()=>openDialog('scheduleDialog'));
  $('scheduleForm')?.addEventListener('submit',async e=>{
    e.preventDefault();
    const title=$('scheduleTitle').value.trim();
    if(!title||!$('scheduleTime').value){toast(state.language==='en'?'Enter a task and time':'Укажи задачу и время');return;}
    const days=[...document.querySelectorAll('.weekday-picker input:checked')].map(x=>Number(x.value));
    if(!days.length){toast(tr('scheduleChooseDay'));return;}
    try{
      await scheduleRequest('/api/schedule',{method:'POST',body:JSON.stringify({title,task_time:$('scheduleTime').value,days,lead_minutes:Number($('scheduleLead').value),timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'})});
      closeDialogSoft($('scheduleDialog'));$('scheduleTitle').value='';await loadSchedule();toast(tr('scheduleAdded'));
    }catch(err){toast(err.message);}
  });
  function initTelegram(){if(!tg)return;tg.ready();tg.expand();try{tg.setHeaderColor('#101019');tg.setBackgroundColor('#101019');}catch(e){}const user=tg.initDataUnsafe?.user;if(user?.first_name)$('userName').textContent=user.first_name;const theme=tg.themeParams||{};if(theme.bg_color)document.documentElement.style.setProperty('--bg',theme.bg_color);}
  const now=new Date();$('dateLabel').textContent=new Intl.DateTimeFormat(state.language==='en'?'en-GB':'ru-RU',{weekday:'long',day:'numeric',month:'long'}).format(now);initTelegram();updateBest();save();applyPreferences();checkAchievements();loadSchedule();
})();
