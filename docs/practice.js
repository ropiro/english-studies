// Два независимых вопроса на тему. Третий вариант — «пока не знаю».
const tests=[
[0,"Скажите, что юристы сейчас в офисе.","The lawyers are in the office.","The lawyers in the office.","Для места нужна связка. Lawyers — множественное число, поэтому are."],
[1,"Уточните, работает ли эта служба по пятницам.","Does this service opens on Fridays?","Does this service open on Fridays?","В вопросе с does форма open не получает окончания -s."],
[2,"На этой неделе вы временно забираете дочь вместо партнёра. Подчеркните временную смену распорядка.","I’m picking her up this week.","I pick her up every week.","Continuous с this week передаёт временную договорённость. Every week означает регулярность."],
[3,"Укажите точную дату в прошлом. We ___ the draft last Tuesday.","have received","received","Дата внутри завершённого периода требует Past Simple."],
[4,"Это первое упоминание одного из многих вариантов. We need ___ alternative.","an","the","Никакой конкретный вариант ещё не выделен. Alternative начинается с гласного звука."],
[5,"Вы просите совета у друга. Can you give me ___?","an advice","some advice","Advice обычно неисчисляемое. Можно сказать a piece of advice."],
[6,"Встреча по желанию. You ___ come if you’re busy.","don’t have to","mustn’t","Don’t have to снимает обязанность. Mustn’t означает запрет."],
[7,"Какой союз показывает неожиданный контраст? ___ the sample was small, the findings were consistent.","Because","Although","Although допускает, что от небольшой выборки ожидали менее однозначной картины. Because указывает причину."],
[0,"Ваша команда рассматривает заявки по четвергам. Выберите нейтральное утверждение.","Our team is review applications on Thursdays.","Our team reviews applications on Thursdays.","Review уже выражает действие. Для единой команды как одного целого подойдёт reviews."],
[1,"Уточните, готов ли проект письма.","Is the draft ready?","Does the draft ready?","Ready — прилагательное. Для вопроса поставьте is перед подлежащим."],
[2,"Опишите постоянное правило кафедры. Каждый год она принимает десять студентов.","The department is admitting ten students right now.","The department admits ten students each year.","Each year задаёт повторяемость. Right now указывает на текущий процесс."],
[3,"Вы знакомы с ней с 2019 года и до сих пор общаетесь.","I’ve known her since 2019.","I knew her since 2019.","Know обозначает состояние. Начало положено в прошлом, связь с настоящим сохранена."],
[4,"Во втором предложении речь о только что названном заявлении. We received an application. ___ application is incomplete.","An","The","Читатель уже знает, о каком заявлении идёт речь."],
[5,"Речь о числе участников. How ___ participants withdrew?","many","much","Participant можно сосчитать. Для множественного числа подходит many."],
[6,"Просить близкого изменить планы неудобно. Выберите мягкую просьбу.","You must change your plans.","Could we move dinner to Friday?","Could we…? оставляет возможность обсудить решение. Must звучит как требование."],
[7,"Выведите следствие. The office was closed, ___ I left a message.","so","but","So передаёт результат. But потребовал бы контраста."]
].map(([unit,q,a,b,ex],i)=>({unit,q,options:[a,b,"Пока не знаю"],correct:[0,1,0,1,0,1,0,1,1,0,1,0,1,0,1,0][i],ex}));
const areas=['Порядок слов и be','Вопросы и отрицания','Настоящее время','Прошлое и результат','Артикли','Количество','Модальные глаголы','Связность речи'];
const parts=['Теория','Чтение','На слух','Практика','Речь и письмо'];
const strands=['Грамматика и стиль','Слова в контексте','Чтение и идеи','Слух и разговор','Письмо и пересказ'];
const levels=['B1','B1+','B2','C1','C2'];

const projectInputs=[
['Учебное расписание','Your tutorial is booked for Thursday at 4 pm in Room 12. If you need a different time, I can see you on Friday at 9 am in Room 18 or online on Monday at 6 pm. Please let me know by noon on Wednesday.','В четверг вы забираете ребёнка в 15:45. В пятницу с 8 до 11 у вас рабочий звонок. В понедельник вы свободны. Подготовьте ответы на два вопроса. Will you need a room? When will you confirm?'],
['Две программы','Course A • Eight weekly seminars on Tuesdays, 6–8 pm. The fee of £240 includes materials. Meetings are on campus. No recordings.\n\nCourse B • Six online Thursday classes, 7–9 pm. The fee is £210. A £35 workbook is required. Recordings are available for two weeks.','Во вторник вам нужно быть дома к 19:00. В два четверга вы сможете подключиться только в 20:00. Бюджет £250. Уточните политику пропусков. Назовите полную цену каждого варианта и один риск, который остался.'],
['Два учебных источника','A • Survey of 80 adults who signed up for an evening series. Forty-eight preferred a recording, 20 preferred a live event and 12 had no preference. The survey did not reach people who had never registered.\n\nB • Internal note. The last three live events attracted 22, 38 and 26 people. A recording received 110 views, including repeat visits. Two speakers declined permission to be recorded.','Отделите предпочтения от фактического участия. Сравните единицы подсчёта и предложите, как проверить гипотезу о формате. Участник просит живую дискуссию, администратор сомневается в затратах.'],
['Вопрос для исследования','Under what conditions, if any, do recordings improve access to university teaching without reducing meaningful participation?','Это возможный вопрос. Для своего варианта сформулируйте наблюдаемый результат и границы выборки. Найдите первичное исследование, обзор и источник с иной точкой зрения. Зафиксируйте автора, год, ссылку и точное место, которое подтверждает вывод. При отсутствии текста ограничьте выводы доступным фрагментом.'],
['Проверка позиции','A critic says: “Your proposal improves access for people already inside the system. What evidence do you have about people it never reaches?” A second critic asks who would bear the cost if your assumptions proved wrong.','Возьмите вопрос из проекта C1 или сформулируйте свой. Приложите таблицу «тезис — источник — ограничение», обозначьте альтернативное объяснение. В ходе защиты ответьте на оба возражения. Для семьи сократите выступление до 90 секунд и сохраните ключевую оговорку.']
];
const placementAudio="Hi, it’s Kate from the library. Your reading group can still meet this Thursday, but the main room is closed. We’ve booked the small room upstairs from six thirty, half an hour later than usual. The lift is out of order. If anyone needs step-free access, please ring me before noon tomorrow. I can arrange a room next door.";

