// Два независимых вопроса на тему. Третий вариант — «пока не знаю».
const tests=[
[0,"Скажите, что юристы сейчас в офисе.","The lawyers are in the office.","The lawyers in the office.","Для места нужна связка. Lawyers — множественное число, поэтому are."],
[1,"Уточните, работает ли эта служба по пятницам.","Does this service opens on Fridays?","Does this service open on Fridays?","В вопросе с does форма open не получает окончания -s."],
[2,"На этой неделе вы встречаете коллегу по утрам. Подчеркните временную смену распорядка.","I’m picking her up this week.","I pick her up every week.","Continuous с this week передаёт временную договорённость. Every week означает регулярность."],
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

const placementAudio="Hi, it’s Kate from the library. Your reading group can still meet this Thursday, but the main room is closed. We’ve booked the small room upstairs from six thirty, half an hour later than usual. The lift is out of order. If anyone needs step-free access, please ring me before noon tomorrow. I can arrange a room next door.";

