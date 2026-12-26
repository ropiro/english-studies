// Each exercise is [focus, context, accepted forms, feedback].
const spelling = [
{
  "title": "Короткие формы в рабочем письме",
  "theory": "В письме коллегам можно писать I’m вместо I am. Апостроф показывает, какие буквы исчезли при соединении слов. В I’m пропущена a, в we’re — a из are, в she’s ready — i из is. Сначала восстановите полную форму и проверьте, подходит ли она к смыслу фразы. Само местоимение I пишется с прописной даже посреди строки. В конце утвердительного ответа оставьте глагол полным.",
  "contrast": "В She’s on duty форма ’s означает is. В She’s sent the invoice это has, за ним стоит причастие sent. Одинаковая запись скрывает разное время.",
  "items": [
    [
      "Заглавная I",
      "Sam and ___ check orders. (i)",
      "I",
      "Местоимение I сохраняет регистр в середине фразы."
    ],
    [
      "Соединение I am",
      "___ in charge of sales. (shorten I am)",
      "I'm",
      "Букву a заменяет апостроф."
    ],
    [
      "Сокращение you are",
      "I hear ___ the new lead. (shorten you are)",
      "you're",
      "Сохраняются обе буквы re."
    ],
    [
      "Должность после he is",
      "___ our editor. (shorten He is)",
      "He's",
      "В is исчезает i."
    ],
    [
      "Имя с кратким is",
      "___ on leave. (shorten Eva is)",
      "Eva's",
      "К имени присоединяется ’s."
    ],
    [
      "Роль группы",
      "___ responsible for orders. (shorten We are)",
      "We're",
      "В are исчезает a."
    ],
    [
      "Указание на коллег",
      "___ in the studio. (shorten They are)",
      "They're",
      "В they сохраняется y перед ’re."
    ],
    [
      "Начальное it is",
      "___ my job to check prices. (shorten It is)",
      "It's",
      "Апостроф стоит перед s."
    ],
    [
      "Сокращение с that",
      "___ the final price. (shorten That is)",
      "That's",
      "Две части пишутся слитно с апострофом."
    ],
    [
      "Краткое there is",
      "___ a second copy. (shorten There is)",
      "There's",
      "Конечная e в there сохраняется."
    ],
    [
      "She has перед причастием",
      "___ approved the order. (shorten She has)",
      "She's",
      "В has опущены ha."
    ],
    [
      "Полная форма в ответе",
      "Are you the buyer? Yes, ___. (I + be)",
      "I am",
      "В конце такого ответа am несёт ударение."
    ]
  ],
  "task": "Представьтесь поставщику. Сократите I am и we are. Закончите вопросом о готовности документов и полным утвердительным ответом.",
  "model": "I’m Jo, your contact for invoices. We’re checking the figures. Are the documents ready? Yes, they are."
},
{
  "title": "Имена, адреса и прописные буквы",
  "theory": "При записи по телефону различайте имя человека, название учреждения и описание его работы. В английском имена, названия городов, языков и дней недели начинаются с прописной. Должность в обычном описании обычно пишут со строчной. В адресах сверяйте дефис, точку и подчёркивание по символам. Передавайте адрес так, как его продиктовали, без автоматической замены регистра.",
  "contrast": "В Please call Professor Reed слово Professor — титул перед фамилией. В Please call the professor это описание человека, названного без имени.",
  "items": [
    [
      "Фамилия с апострофом",
      "Please register me as ___. (O apostrophe Neil)",
      "O'Neil",
      "Разделите O и Neil апострофом."
    ],
    [
      "Дефис в двойной фамилии",
      "My surname is ___. (Lane hyphen Fox)",
      "Lane-Fox",
      "Вокруг дефиса пробелов нет."
    ],
    [
      "Инициалы с точками",
      "My initials are ___. (J and K, spaced with full stops)",
      "J. K.",
      "По условию точка стоит после каждой буквы."
    ],
    [
      "Титул с именем",
      "Please ask ___ Khan. (professor)",
      "Professor",
      "Титул перед фамилией начинается с прописной."
    ],
    [
      "Должность в описании",
      "Call the ___ on duty. (Manager)",
      "manager",
      "Общее название должности пишут со строчной."
    ],
    [
      "Язык занятий",
      "Is the course in ___? (english)",
      "English",
      "У названий языков прописная буква."
    ],
    [
      "День приёма",
      "Can I come on ___? (wednesday)",
      "Wednesday",
      "Пишем Wednesday с d перед n."
    ],
    [
      "Часть адреса",
      "Meet me on ___. (king street)",
      "King Street",
      "В названии улицы оба слова с прописной."
    ],
    [
      "Точка в имени почты",
      "Write to ___. (jo dot lee at example dot org)",
      "jo.lee@example.org",
      "Dot обозначает точку."
    ],
    [
      "Подчёркивание в адресе",
      "Reply to ___. (help underscore desk at example dot org)",
      "help_desk@example.org",
      "Underscore передаётся знаком _."
    ],
    [
      "Две одинаковые буквы",
      "Book it under ___. (B, E, double L)",
      "Bell|BELL",
      "Double L означает две буквы l."
    ],
    [
      "Границы прямого вопроса",
      "Is my name on the ___ (list + punctuation)",
      "list?",
      "В конце прямого вопроса нужен вопросительный знак."
    ]
  ],
  "task": "Подтвердите запись Мэй Чен на вторник. Назовите курс английского, город и адрес с подчёркиванием для исправлений. Используйте домен example.org.",
  "model": "May Chen is booked for the English course in Leeds on Tuesday. Please send corrections to course_desk@example.org."
},
{
  "title": "Привычки и перемены в написании глагола",
  "theory": "В расписании часто соседствуют два типа форм. Для he или she регулярный глагол получает -s, после шипящих окончаний вроде -sh и -ch пишут -es. В сочетании «согласная + y» буква y перед этим окончанием меняется на ie. Для временного действия нужна форма на -ing. Перед ней обычная конечная немая e отпадает, а y остаётся. Сочетание -ie меняется на y. Сравнивайте формы одного глагола рядом.",
  "contrast": "В She drives on Fridays видна основа drive и окончание -s. В She’s driving today перед -ing исчезла e. Написание drivs нельзя получить по этому правилу.",
  "items": [
    [
      "Обычная основа + s",
      "Lee ___ at six. (start, usually)",
      "starts",
      "После t добавляем s."
    ],
    [
      "Окончание после -sh",
      "She ___ at five. (finish, usually)",
      "finishes",
      "После sh пишем es."
    ],
    [
      "Окончание после -ch",
      "Jo ___ the early bus. (catch, every day)",
      "catches",
      "После ch со звуком ч пишем es."
    ],
    [
      "Конечная -x",
      "Kim ___ bikes on Fridays. (fix)",
      "fixes",
      "К x присоединяется es."
    ],
    [
      "Форма goes",
      "He ___ home at noon. (go, usually)",
      "goes",
      "У go форма третьего лица goes."
    ],
    [
      "Согласная перед y",
      "She ___ the keys. (carry, usually)",
      "carries",
      "После r меняем y на ies."
    ],
    [
      "Гласная перед y",
      "Jo ___ the driver. (pay, usually)",
      "pays",
      "После a буква y сохраняется."
    ],
    [
      "Немая e перед -ing",
      "I’m ___ today. (drive)",
      "driving",
      "Опускаем e перед ing."
    ],
    [
      "Сочетание -ee",
      "We’re ___ a friend. (see)",
      "seeing",
      "Обе e остаются."
    ],
    [
      "Переход -ie в y",
      "He’s ___ down. (lie)",
      "lying",
      "Перед ing сочетание ie заменяется на y."
    ],
    [
      "Сохранение y в -ing",
      "I’m ___ a new route. (try)",
      "trying",
      "Перед ing букву y сохраняем."
    ],
    [
      "Краткая гласная перед p",
      "We’re ___ near home. (stop)",
      "stopping",
      "После одной краткой гласной p удваивается."
    ]
  ],
  "task": "Опишите привычный вторник и временную замену. Используйте глаголы carry, drive и wait в личной форме или с -ing.",
  "model": "Jo usually carries the bags and I drive. Today Jo is driving and I’m waiting at the gate."
},
{
  "title": "Как записать завершённое действие",
  "theory": "В отчёте о заявке сначала восстановите глагол. У правильных глаголов прошедшая форма и причастие обычно пишутся одинаково. К основе приписывается -ed, к конечной e — только d. После согласной y превращается в i. Звучать это окончание может по-разному, поэтому слух не подскажет, нужна ли буква e. У неправильных глаголов форму приходится сверять отдельно, особенно после have.",
  "contrast": "В We sent it yesterday стоит прошедшая форма sent. В We’ve sent it today причастие выглядит так же. У write формы разные — wrote и written.",
  "items": [
    [
      "Звук t на письме",
      "We ___ the files. (check, past)",
      "checked",
      "Хотя слышится t, пишем ed."
    ],
    [
      "Звук d на письме",
      "They ___ the office. (call, past)",
      "called",
      "К двум l добавляем ed."
    ],
    [
      "Слог после t",
      "I ___ an hour. (wait, past)",
      "waited",
      "Окончание ed здесь образует слог."
    ],
    [
      "Финальная e перед d",
      "I ___ the notice. (receive, past)",
      "received",
      "К receive добавляем только d."
    ],
    [
      "Замена y в прошедшем",
      "She ___ online. (apply, past)",
      "applied",
      "После l меняем y на i перед ed."
    ],
    [
      "Гласная и y перед -ed",
      "We ___ the launch. (delay, past)",
      "delayed",
      "После a буква y сохраняется."
    ],
    [
      "Двойная t в submit",
      "I ___ the draft. (submit, past)",
      "submitted",
      "Последний слог ударный, t удваивается."
    ],
    [
      "Неударное -er",
      "They ___ a refund. (offer, past)",
      "offered",
      "Второй слог без ударения, r одна."
    ],
    [
      "Буква k после c",
      "He ___ during the call. (panic, past)",
      "panicked",
      "У panic перед ed добавляется k."
    ],
    [
      "Send в прошедшем",
      "I ___ the form yesterday. (send)",
      "sent",
      "В прошедшем времени d меняется на t."
    ],
    [
      "Write в прошедшем",
      "She ___ to us last week. (write)",
      "wrote",
      "Без have здесь нужна форма wrote."
    ],
    [
      "Причастие written",
      "The editor has ___ back. (write)",
      "written",
      "После has пишем written с двумя t."
    ]
  ],
  "task": "Сообщите редактору, что вы вчера исправили заявку, отправили её и сегодня получили ответ. Включите два правильных глагола и причастие written.",
  "model": "I corrected the form and submitted it yesterday. The editor has written back today."
},
{
  "title": "Немая e и границы основы",
  "theory": "В инструкциях к документам легко потерять последнюю букву корня. Перед суффиксом с гласной буквой немая e часто отпадает, например revise → revising. Перед согласной обычно сохраняется, например use → useful. Есть причины оставить e перед гласной. В changeable она помогает сохранить чтение g, в noticeable — чтение c. Слова на -ee требуют отдельной проверки. Решение зависит и от суффикса, и от самого слова.",
  "contrast": "Сравните use → usable и use → useful. Нормативный вариант useable тоже встречается. Задайте написание в редакционном словаре и применяйте его ко всему документу.",
  "items": [
    [
      "Изменение revise",
      "Finish ___ the draft. (revise)",
      "revising",
      "Перед ing конечная e исчезает."
    ],
    [
      "Основа name",
      "Check the ___ convention. (name + ing)",
      "naming",
      "Выпадает последняя e."
    ],
    [
      "Суффикс -er у write",
      "Contact the original ___. (write + er)",
      "writer",
      "Сохраняется одна t, e основы исчезает."
    ],
    [
      "Суффикс -al",
      "We need formal ___. (approve + al)",
      "approval",
      "Перед al убираем e в approve."
    ],
    [
      "Суффикс -ful",
      "These notes are ___. (use + ful)",
      "useful",
      "Перед f сохраняем e, в ful одна l."
    ],
    [
      "Суффикс -less",
      "Delete the ___ copy. (date + less)",
      "dateless",
      "Перед l остаётся e."
    ],
    [
      "Суффикс -ly",
      "Save the file ___. (safe + ly)",
      "safely",
      "Пишем safe целиком."
    ],
    [
      "Суффикс -ment",
      "Check the new ___. (arrange + ment)",
      "arrangement",
      "Видна полная основа arrange."
    ],
    [
      "Мягкая g в -geable",
      "The schedule is ___. (change + able)",
      "changeable",
      "Буква e поддерживает чтение g."
    ],
    [
      "Мягкая c в -ceable",
      "Make the edit ___. (notice + able)",
      "noticeable",
      "Буква e сохраняет чтение c как s."
    ],
    [
      "Удвоенная гласная",
      "We are ___ up space. (free + ing)",
      "freeing",
      "Обе e остаются перед ing."
    ],
    [
      "Исключение truly",
      "Is this ___ final? (true + ly)",
      "truly",
      "В truly буква e выпадает перед l."
    ]
  ],
  "task": "Попросите коллегу обновить файл и сделать заметнее одну правку, оставив исходную версию без изменений. Используйте updating, noticeable и unchanged.",
  "model": "When updating the file, make the new date more noticeable. Leave the original unchanged."
},
{
  "title": "Количество и множественное число",
  "theory": "В просьбе о поддержке проверьте, что именно считаете. Можно назвать two suggestions или two pieces of advice. Число во втором случае отмечено на pieces. После шипящих и x обычно пишут -es, после согласной с y — -ies. В некоторых словах f или fe превращается в ves, но общего правила для всех таких основ нет. Для заимствований и слов с изменением корневой гласной лучше запомнить пару.",
  "contrast": "Сравните a little advice и a few tips. В advice буква s не добавляется. В tips окончание показывает, что речь идёт об отдельных рекомендациях.",
  "items": [
    [
      "Счёт предложений",
      "I have two ___. (suggestion)",
      "suggestions",
      "Обычное окончание s."
    ],
    [
      "Шипящая в wish",
      "Tell me your three ___. (wish)",
      "wishes",
      "К sh добавляем es."
    ],
    [
      "Конечная s",
      "We both need new ___. (address)",
      "addresses",
      "После ss пишем es."
    ],
    [
      "Перенос y в priority",
      "We have different ___. (priority)",
      "priorities",
      "Согласная перед y даёт ies."
    ],
    [
      "Гласная перед y в существительном",
      "Take two ___ off. (day)",
      "days",
      "В сочетании ay сохраняем y."
    ],
    [
      "Переход fe → ves",
      "Our ___ have changed. (life)",
      "lives",
      "Во множественном числе life даёт lives."
    ],
    [
      "Исключение на -f",
      "We talked about our ___. (belief)",
      "beliefs",
      "В belief сохраняется f."
    ],
    [
      "Исключение на -o",
      "I found two ___. (photo)",
      "photos",
      "У photo добавляется только s."
    ],
    [
      "Чередование в person",
      "Three ___ offered help. (person, ordinary plural)",
      "people|persons",
      "Обычно people, в официальном стиле возможно persons."
    ],
    [
      "Неизменяемое средство",
      "We need several ___ of support. (means)",
      "means",
      "В обоих числах пишется means."
    ],
    [
      "Неисчисляемое advice",
      "I could use some ___. (advice)",
      "advice",
      "В значении «советы» форма неизменна."
    ],
    [
      "Единица информации",
      "I need two ___ of information. (piece)",
      "pieces",
      "Окончание s ставится на piece."
    ]
  ],
  "task": "Предложите другу помощь с двумя делами и спросите, нужны ли ему советы. Включите формы tasks, priorities и advice.",
  "model": "I can take on two tasks today. What are your priorities? Would you like some advice as well?"
},
{
  "title": "Отрицания и похожие на слух формы",
  "theory": "В правилах участия одно сокращение меняет смысл разрешения. Полная отрицательная форма can обычно пишется одним словом cannot, а must not — двумя. В краткой записи пропущенные буквы отмечаются апострофом. Проверьте отдельно won’t и shan’t, где меняется вид основы. В официальных инструкциях полная запись иногда облегчает чтение. В can not only … but also слово not открывает парную конструкцию.",
  "contrast": "Сравните You can’t enter и You don’t have to enter. Первое закрывает возможность входа, второе оставляет выбор. В обоих отрицаниях n стоит перед апострофом.",
  "items": [
    [
      "Слитное cannot",
      "You ___ enter yet. (full negative of can, one word)",
      "cannot",
      "Обычная полная форма слитная."
    ],
    [
      "Сокращение cannot",
      "I ___ attend. (shorten cannot)",
      "can't",
      "В краткой форме только одна n."
    ],
    [
      "Раздельное must not",
      "Guests ___ share badges. (expand mustn’t)",
      "must not",
      "Сохраняем два слова."
    ],
    [
      "Модальное mustn’t",
      "You ___ film here. (shorten must not)",
      "mustn't",
      "Апостроф заменяет o."
    ],
    [
      "Do с отрицанием",
      "We ___ need a pass. (shorten do not)",
      "don't",
      "Пишем do и n’t."
    ],
    [
      "Does с отрицанием",
      "It ___ apply here. (shorten does not)",
      "doesn't",
      "В does сохраняется e."
    ],
    [
      "Форма won’t",
      "We ___ charge you. (shorten will not)",
      "won't",
      "У will при сокращении меняется основа."
    ],
    [
      "Отрицание с be",
      "The pass ___ valid. (shorten is not)",
      "isn't",
      "После is ставим n’t."
    ],
    [
      "Отрицание с have",
      "They ___ replied. (shorten have not)",
      "haven't",
      "В have остаётся e."
    ],
    [
      "Похожее на cant",
      "The notice uses legal ___. (cant / can’t)",
      "cant",
      "Существительное cant обозначает в том числе жаргон."
    ],
    [
      "Отрицание и вопрос о принадлежности",
      "___ pass is missing? (whose / who’s)",
      "Whose",
      "Whose спрашивает, кому принадлежит пропуск."
    ],
    [
      "Раздельное not only",
      "You ___ only apply but also appeal. (can + not)",
      "can not",
      "Not относится к only в парной конструкции."
    ]
  ],
  "task": "Уточните правила замены гостя. Одно ограничение передайте полной формой cannot. Добавьте, что новая заявка необязательна, используя don’t.",
  "model": "Can I send another guest? I understand I cannot transfer my badge. Do you mean I don’t have to submit a new form?"
},
{
  "title": "Запятая между причиной и решением",
  "theory": "Найдите в предложении пары «кто — что делает». Две самостоятельные части можно соединить запятой и союзом but, so или and. В этом разделе ставим такую запятую и в коротких примерах. Если у двух действий одно подлежащее, перед and запятая обычно не нужна. Придаточное причины или уступки в начале отделяют запятой. В конце тесно связанную причину обычно оставляют без неё.",
  "contrast": "В I called and apologised одно подлежащее I. В I called, and Jo apologised появляется второй участник. Запятая помогает увидеть границу частей.",
  "items": [
    [
      "Причина впереди",
      "Because the train was ___ we left. (late)",
      "late,",
      "После начальной причины ставим запятую."
    ],
    [
      "Причина в конце",
      "We ___ because the train was late. (left)",
      "left",
      "Причина тесно связана со сказуемым."
    ],
    [
      "Начальная уступка",
      "Although I was ___ I called. (tired)",
      "tired,",
      "Закрываем придаточную часть."
    ],
    [
      "Противопоставление через but",
      "I ___ but nobody answered. (called)",
      "called,",
      "Две самостоятельные части."
    ],
    [
      "Общий субъект перед but",
      "I called ___ but got no reply. (twice)",
      "twice",
      "Второе действие относится к тому же I."
    ],
    [
      "Следствие через so",
      "I was ___ so we took a taxi. (late)",
      "late,",
      "Перед so граница двух частей."
    ],
    [
      "Связь через and",
      "I ___ and Jo replied. (wrote)",
      "wrote,",
      "После союза новое подлежащее."
    ],
    [
      "Два действия одного лица",
      "I ___ and apologised. (called)",
      "called",
      "Сохраняется общее подлежащее."
    ],
    [
      "Время впереди",
      "When we ___ the doors were shut. (arrived)",
      "arrived,",
      "Запятая завершает начальную часть времени."
    ],
    [
      "Тесная связь с when",
      "I ___ when I arrived. (called)",
      "called",
      "Время в конце входит в основное сообщение."
    ],
    [
      "Обращение в начале",
      "___ I owe you an apology. (Sam)",
      "Sam,",
      "Имя адресата отделяется."
    ],
    [
      "Обращение в конце",
      "I’m ___ Sam. (sorry)",
      "sorry,",
      "Запятая стоит перед именем адресата."
    ]
  ],
  "task": "Объясните отмену встречи в трёх фразах. Начните первую с Although, во второй соедините две части через so, в третьей оставьте два действия при одном подлежащем.",
  "model": "Although I meant to come, I had to work. I missed your call, so I sent a message. I can meet tomorrow and bring the papers."
},
{
  "title": "Удвоение на границе суффикса",
  "theory": "Восстанавливая прошлое, проверьте не только форму времени. Перед -ed и -ing согласная часто удваивается после одной краткой гласной в односложной основе. В более длинном слове важно ударение на последнем слоге. Сочетания двух согласных или двух гласных обычно блокируют удвоение. Конечные w, x и y ведут себя отдельно. Для конечной l встречаются региональные различия.",
  "contrast": "В admitted ударение падает на mit, поэтому t удваивается. В visited ударение на первом слоге, поэтому пишем одну t. По одному виду окончания это различие не установить.",
  "items": [
    [
      "Удвоение n",
      "We ___ the review. (plan, past)",
      "planned",
      "В plan одна гласная перед n."
    ],
    [
      "Удвоение g",
      "They ___ the file. (tag, past)",
      "tagged",
      "Краткая a перед одиночной g."
    ],
    [
      "Удвоение r",
      "We ___ extra costs. (incur, past)",
      "incurred",
      "Ударение на последнем слоге."
    ],
    [
      "Удвоение t после ударной i",
      "I ___ an error. (admit, past)",
      "admitted",
      "Ударное mit даёт mitt."
    ],
    [
      "Безударная конечная n",
      "They ___ late. (open, past)",
      "opened",
      "Ударение на o, поэтому n одна."
    ],
    [
      "Безударная конечная t",
      "I ___ the site. (visit, past)",
      "visited",
      "Ударение в начале."
    ],
    [
      "Группа согласных",
      "We ___ the case. (report, past)",
      "reported",
      "Перед t уже стоит r."
    ],
    [
      "Две гласные основы",
      "It ___ all day. (rain, past)",
      "rained",
      "Перед n две гласные буквы."
    ],
    [
      "Исключение для x",
      "They ___ the fault. (fix, past)",
      "fixed",
      "Конечная x не удваивается."
    ],
    [
      "Исключение для w",
      "They ___ us in. (allow, past)",
      "allowed",
      "Конечная w остаётся одна."
    ],
    [
      "Британское удвоение l",
      "We ___ together. (travel, past, usual UK)",
      "travelled",
      "Британская норма часто удваивает l и без ударения."
    ],
    [
      "Американская одиночная l",
      "They ___ the trip. (cancel, past, usual US)",
      "canceled|cancelled",
      "В США чаще canceled, встречается и cancelled."
    ]
  ],
  "task": "Для собеседования опишите, как вы запланировали встречу, открыли запись и допустили ошибку. Включите формы plan, open и admit в прошедшем времени.",
  "model": "I planned the meeting and opened registration. I later admitted that the date was wrong."
},
{
  "title": "Календарная запись без двусмысленности",
  "theory": "Дата 04/05 может привести двух людей на встречу в разные месяцы. В международном письме пишите месяц словом. В последовательности «день месяц год» запятые обычно не нужны. В американской последовательности «месяц день, год» внутри предложения год выделяют запятыми. В заданиях с часами используйте двоеточие, в интервалах — короткое тире без пробелов. Это соглашения редакции.",
  "contrast": "Сравните 4 May 2028 и May 4, 2028. Это один день. В цифровой строке 2028-05-04 месяц стоит между годом и днём. Название месяца в английском всегда с прописной.",
  "items": [
    [
      "День перед месяцем",
      "We leave on ___. (7 / june / 2028, UK words for month)",
      "7 June 2028",
      "В таком порядке запятые не нужны."
    ],
    [
      "Месяц перед днём",
      "We return on ___. (July / 5 / 2028, US)",
      "July 5, 2028",
      "Год отделяем запятой."
    ],
    [
      "Закрытие года",
      "On April 6, ___ we met. (2025)",
      "2025,",
      "Вторая запятая закрывает год."
    ],
    [
      "Месяц без дня",
      "We met in ___. (march / 2024)",
      "March 2024",
      "Год после месяца без запятой."
    ],
    [
      "Дата для сортировки",
      "File date — ___. (9 May 2027, YYYY-MM-DD)",
      "2027-05-09",
      "По две цифры у месяца и дня."
    ],
    [
      "Полночь",
      "The shift starts at ___. (midnight, HH:MM, start of day)",
      "00:00",
      "Начало суток обозначаем нулями."
    ],
    [
      "После полудня",
      "Meet me at ___. (4:15 pm, HH:MM)",
      "16:15",
      "В суточной записи добавляем 12 к 4."
    ],
    [
      "Интервал часов",
      "Office hours — ___. (09:00 to 12:00, en dash)",
      "09:00–12:00|09:00-12:00",
      "В наборе интервал соединяет короткое тире."
    ],
    [
      "Десятилетие",
      "The route opened in the ___. (1990, decade)",
      "1990s",
      "Перед s у десятилетия апострофа нет."
    ],
    [
      "Век словами",
      "It dates from the ___ century. (21, words)",
      "twenty-first",
      "Две части порядкового числительного соединяет дефис."
    ],
    [
      "Числительное twelfth",
      "Take the ___ train. (12, ordinal in words)",
      "twelfth",
      "В twelve меняем ve на fth."
    ],
    [
      "Сезон в тексте",
      "We plan to travel in ___. (Spring, season)",
      "spring",
      "Название сезона обычно со строчной."
    ]
  ],
  "task": "Подтвердите встречу на 6 апреля 2028 года в 14 часов 30 минут по местному времени. Предложите запасной день. Не используйте цифровую запись месяца.",
  "model": "Let’s meet on 6 April 2028 at 14:30 local time. If the train is late, we can meet on 7 April instead."
},
{
  "title": "Сравнительные формы и денежные суммы",
  "theory": "Сравнивая курсы, следите за концом слова. При добавлении -er или -est конечная e остаётся в одном экземпляре. После согласной y переходит в i. Краткая гласная в big требует второй g. Длинные прилагательные часто образуют степень отдельным словом more или most. При записи цен здесь следуем британскому оформлению с символом валюты перед числом и точкой перед пенсами.",
  "contrast": "В a cheaper course меняется само прилагательное. В a more useful course степень выражена отдельным словом. Вариант more cheaper дважды обозначил бы одно сравнение.",
  "items": [
    [
      "Степень без удвоения",
      "Plan A is ___. (cheap, comparative)",
      "cheaper",
      "После ea согласную не удваиваем."
    ],
    [
      "Одна e в степени",
      "This room is ___. (large, comparative)",
      "larger",
      "К large достаточно добавить r."
    ],
    [
      "Одна e перед -st",
      "This is the ___ option. (safe, superlative)",
      "safest",
      "К safe добавляем st."
    ],
    [
      "Переход y в i перед -er",
      "The test is ___. (easy, comparative)",
      "easier",
      "Перед er пишем i вместо y."
    ],
    [
      "Y перед -est",
      "This is our ___ week. (busy, superlative)",
      "busiest",
      "Меняем y на i."
    ],
    [
      "Удвоение в big",
      "The second group is ___. (big, comparative)",
      "bigger",
      "После краткой i удваиваем g."
    ],
    [
      "Одна g после n",
      "This class is ___. (long, comparative)",
      "longer",
      "В конце основы уже две согласные."
    ],
    [
      "Составная степень",
      "The seminar is ___. (useful, comparative with more)",
      "more useful",
      "У more отдельное написание."
    ],
    [
      "Степень good",
      "The second offer is ___. (good, comparative)",
      "better",
      "В особой форме better две t."
    ],
    [
      "Цена в фунтах",
      "The fee is ___. (225 pounds, use £)",
      "£225",
      "Символ вплотную к числу."
    ],
    [
      "Десятичная часть цены",
      "A class costs ___. (8 pounds 50 pence, use £)",
      "£8.50",
      "Два знака для пенсов после точки."
    ],
    [
      "Цена за час",
      "The fee is ___. (12 pounds per hour, use £ and /h)",
      "£12/h",
      "Косая черта связывает сумму и единицу."
    ]
  ],
  "task": "Сравните курс за 160 фунтов с курсом за 215 фунтов. Первый дешевле, у второго более полезная программа. Используйте обе степени сравнения и обе цены.",
  "model": "At £160, the first course is cheaper. The £215 course offers a more useful programme."
},
{
  "title": "Кому принадлежит задача",
  "theory": "Для обозначения связи с человеком сначала запишите владельца целиком. У одного человека добавьте ’s. Во множественном числе на s оставьте один апостроф после s. У нестандартной формы без конечной s снова потребуется ’s. В сочетании двух имён выбор зависит от того, идёт ли речь об общем расписании или о двух независимых списках. У притяжательных местоимений свои формы.",
  "contrast": "Сравните my partner’s tasks и my partners’ tasks. Первое относится к одному партнёру, второе к нескольким. Число задач в обеих фразах одинаково, меняется число владельцев.",
  "items": [
    [
      "Один владелец",
      "This is my ___ list. (one partner)",
      "partner's",
      "К partner добавляем ’s."
    ],
    [
      "Несколько владельцев",
      "Both ___ schedules changed. (two partners)",
      "partners'",
      "Сначала partners, затем апостроф."
    ],
    [
      "Множественное без s",
      "The ___ rota is full. (women, possessive)",
      "women's",
      "В women нет конечной s."
    ],
    [
      "Форма people",
      "Respect other ___ time. (people, possessive)",
      "people's",
      "К people присоединяем ’s."
    ],
    [
      "Общий предмет",
      "This is ___ flat. (Sam and Jo, shared)",
      "Sam and Jo's",
      "Общая связь отмечена на втором имени."
    ],
    [
      "Отдельные вещи",
      "Compare ___ lists. (Sam and Jo, separate possessives)",
      "Sam's and Jo's",
      "Для разных списков две формы с ’s."
    ],
    [
      "Неопределённый владелец",
      "It’s ___ turn. (someone else, possessive)",
      "someone else's",
      "Окончание получает последнее слово."
    ],
    [
      "Собственное имя на s",
      "It’s ___ task. (James, use apostrophe plus s)",
      "James's",
      "По заданному стилю к имени добавляем ’s."
    ],
    [
      "Притяжательное its",
      "The team sets ___ hours. (its / it’s)",
      "its",
      "Принадлежность у its без апострофа."
    ],
    [
      "Самостоятельное yours",
      "This list is ___. (your, independent form)",
      "yours",
      "В yours апострофа нет."
    ],
    [
      "Период в единственном",
      "I need a ___ notice. (week, possessive)",
      "week's",
      "Одна неделя требует ’s."
    ],
    [
      "Период во множественном",
      "Give us two ___ notice. (weeks, possessive)",
      "weeks'",
      "Апостроф после множественного s."
    ]
  ],
  "task": "Опишите общий календарь Сэма и Джо, отдельные списки дел и расписание одного соседа. Расставьте апострофы.",
  "model": "Sam and Jo’s calendar is shared. Sam’s and Jo’s lists are separate. Our neighbour’s schedule is on the wall."
},
{
  "title": "Глагол и технический термин",
  "theory": "Шаг инструкции часто обозначается глаголом из двух частей. Когда это действие превращается в название функции или результата, части могут слиться либо соединиться дефисом. Единого способа собрать существительное нет. В этом разделе словарь службы поддержки закрепляет login, backup, setup, checkout, follow-up и sign-in. В цитате с экрана сохраняйте точную надпись интерфейса.",
  "contrast": "Сравните Back up your files и Keep a backup. В первом случае между back и up можно поставить местоимение — back them up. Во втором backup обозначает результат.",
  "items": [
    [
      "Войти в систему",
      "Please ___ again. (log + in)",
      "log in",
      "Глагол и частица отдельно."
    ],
    [
      "Данные для входа",
      "Check your ___ details. (log + in)",
      "login",
      "Термин пишется слитно."
    ],
    [
      "Создание копии",
      "Please ___ the folder. (back + up)",
      "back up",
      "В инструкции это глагол."
    ],
    [
      "Резервная копия",
      "Keep a ___. (back + up)",
      "backup",
      "Результат действия назван одним словом."
    ],
    [
      "Настроить профиль",
      "Please ___ a profile. (set + up)",
      "set up",
      "Глагол отделяется от up."
    ],
    [
      "Конфигурация",
      "The ___ looks correct. (set + up)",
      "setup",
      "Здесь существительное по словарю раздела."
    ],
    [
      "Проверить страницу",
      "Please ___ this page. (check + out)",
      "check out",
      "Действие перед дополнением."
    ],
    [
      "Экран оплаты",
      "Return to ___. (check + out)",
      "checkout",
      "Название этапа пишется слитно."
    ],
    [
      "Связаться повторно",
      "I’ll ___ tomorrow. (follow + up)",
      "follow up",
      "После will нужен глагол."
    ],
    [
      "Повторное письмо",
      "Send a ___ email. (follow + up)",
      "follow-up",
      "Определение с дефисом."
    ],
    [
      "Авторизация",
      "Please ___ first. (sign + in)",
      "sign in",
      "Два слова в глагольной группе."
    ],
    [
      "Страница входа",
      "Open the ___ page. (sign + in)",
      "sign-in",
      "Перед page составное определение."
    ]
  ],
  "task": "Напишите три пункта поддержки. Используйте log in, backup, set up и уточните, что делать при повторной ошибке.",
  "model": "Log in and make a backup. Set up a new profile. If the error returns, contact support."
},
{
  "title": "Запятые и круг кандидатов",
  "theory": "Уточнение может отбирать нужных кандидатов или сообщать дополнительные сведения об уже определённой группе. В первом случае оборот с who или which входит в обозначение группы без запятых. Во втором его обособляют с двух сторон, а в конце предложения достаточно одной запятой перед ним. В английском возможен ограничительный which. Смотреть нужно на роль оборота в данном тексте.",
  "contrast": "В The editors who speak French can help названа часть редакторов. В The editors, who speak French, can help знание языка приписано всей указанной группе.",
  "items": [
    [
      "Отбор по навыку",
      "Choose the ___ who speaks Greek. (editor, one of six)",
      "editor",
      "Уточнение определяет выбор."
    ],
    [
      "Пояснение к имени",
      "___ who teaches law, can help. (Leo, already identified)",
      "Leo,",
      "Открываем вставку после имени."
    ],
    [
      "Закрытие пояснения",
      "Leo, who teaches ___ can help. (law)",
      "law,",
      "Вторая запятая завершает оборот."
    ],
    [
      "Уточнение в конце",
      "Call our only ___ who lives nearby. (translator)",
      "translator,",
      "Человек уже определён."
    ],
    [
      "Отбор через that",
      "Find the ___ that lists her work. (page)",
      "page",
      "Уточнение с that необходимо."
    ],
    [
      "Отбор через which",
      "Select the ___ which shows dates. (file, distinguishing feature)",
      "file",
      "Название файла определяется по содержанию."
    ],
    [
      "Поясняющее which",
      "Her only ___ which arrived today, is brief. (reference)",
      "reference,",
      "Время получения — добавочное сведение."
    ],
    [
      "Должность после имени",
      "Ask ___ our lead editor, to check. (Mia)",
      "Mia,",
      "Должность поясняет известное имя."
    ],
    [
      "Конец приложения",
      "Ask Mia, our lead ___ to check. (editor)",
      "editor,",
      "Парная запятая закрывает приложение."
    ],
    [
      "Отбор причастием",
      "Only ___ holding a permit may enter. (staff)",
      "staff",
      "Оборот сужает круг лиц."
    ],
    [
      "Пояснение с whose",
      "___ whose CV you saw, has agreed. (Ray, known candidate)",
      "Ray,",
      "При известном лице ставим запятую."
    ],
    [
      "Без союза на границе",
      "The editor I ___ has replied. (recommended)",
      "recommended",
      "Сказуемое не отделяем от полной группы подлежащего."
    ]
  ],
  "task": "Укажите, что из пяти переводчиков двое знают испанский. Затем назовите конкретного переводчика и добавьте необязательное сведение о стаже.",
  "model": "The two translators who speak Spanish can help. Nina, who has ten years of experience, is available."
},
{
  "title": "Письменное условие и исключение",
  "theory": "Проверьте, где заканчивается условие допуска и с чего начинается результат. Перед главной частью после начального if или unless поставьте запятую. В тесно связанном условии после главной части она обычно не нужна. Различайте if и whether, формы even if и as long as сохраняйте раздельными. В памятке проверьте действие каждого исключения на двух людях с разным статусом.",
  "contrast": "В If invited, register today опущены you are, но граница условия осталась. В Register today if invited условие в конце уточняет распоряжение.",
  "items": [
    [
      "Начальное if",
      "If places ___ we will call. (remain)",
      "remain,",
      "Запятая закрывает условие."
    ],
    [
      "Конечное if",
      "We will ___ if places remain. (call)",
      "call",
      "Условие непосредственно связано с call."
    ],
    [
      "Начальное unless",
      "Unless you ___ access will expire. (register)",
      "register,",
      "После начального исключения нужна запятая."
    ],
    [
      "Условие без глагола-связки",
      "If ___ show your pass. (asked)",
      "asked,",
      "Краткая форма также отделяется."
    ],
    [
      "Начальное provided",
      "Provided you ___ entry is free. (register)",
      "register,",
      "Главная часть начинается после запятой."
    ],
    [
      "Even if",
      "Apply ___ you are unsure. (even + if)",
      "even if",
      "Два отдельных слова."
    ],
    [
      "As long as",
      "Stay ___ your pass is valid. (as + long + as)",
      "as long as",
      "Три слова в условном союзе."
    ],
    [
      "In case",
      "Save a copy ___ the link fails. (in + case)",
      "in case",
      "В значении «на случай» пишем раздельно."
    ],
    [
      "Whether и weather",
      "Check ___ a badge is required. (weather / whether)",
      "whether",
      "Вопрос «требуется ли» вводит whether."
    ],
    [
      "Except и accept",
      "Everyone ___ visitors may enter. (except / accept)",
      "except",
      "Исключение обозначает except."
    ],
    [
      "Otherwise после точки",
      "Register today. ___ entry may be delayed. (otherwise, introductory)",
      "Otherwise,",
      "Начало предложения и вводная запятая."
    ],
    [
      "Or между частями",
      "Show your ___ or we will refuse entry. (pass)",
      "pass,",
      "В памятке разделяем две самостоятельные части."
    ]
  ],
  "task": "Напишите памятку о входе. Нужны начальное условие с if, конечное с unless и фраза even if. Укажите, что приглашение само по себе не гарантирует место.",
  "model": "If you have an invitation, register online. You cannot enter unless you register. Even if you register, a seat is not guaranteed."
},
{
  "title": "Приставки и выбор значения",
  "theory": "С приставкой re- глагол часто пишут слитно. Дефис помогает, если без него получится другое слово, как в re-sign и resign. В некоторых словарях для новых сочетаний допускается несколько вариантов. В этой главе используем слитные reconsider, rewrite, reconnect и дефис при различии значений. У отрицательных приставок встречаются формы im-, il- и ir-. Их выбор связан с начальным звуком основы и историей слова.",
  "contrast": "В I resigned человек оставил должность. В I re-signed the agreement он подписал соглашение заново. По контексту определите действие до того, как выбрать дефис.",
  "items": [
    [
      "Повторная подпись",
      "I can ___ the form. (sign again, re-)",
      "re-sign",
      "Дефис отличает повторную подпись."
    ],
    [
      "Отставка",
      "I decided to ___ from the board. (resign / re-sign)",
      "resign",
      "В значении «уйти» слово слитное."
    ],
    [
      "Различие recover и re-cover",
      "We need to ___ the chair. (put a new cover on, use re- and a hyphen)",
      "re-cover",
      "Дефис отличает замену обивки от значения «восстановить»."
    ],
    [
      "Новое обдумывание",
      "Please ___ your offer. (re + consider)",
      "reconsider",
      "Слитная форма по словарю."
    ],
    [
      "Новая редакция",
      "I’ll ___ the letter. (re + write)",
      "rewrite",
      "Приставка присоединяется к write."
    ],
    [
      "Восстановление связи",
      "Let’s ___ next month. (re + connect)",
      "reconnect",
      "В connect обе n сохраняются."
    ],
    [
      "Отрицание перед p",
      "The timing is ___. (possible, negative prefix)",
      "impossible",
      "Перед p закрепилась im-."
    ],
    [
      "Отрицание перед l",
      "The choice seems ___. (logical, negative prefix)",
      "illogical",
      "Встречаются l приставки и l корня."
    ],
    [
      "Отрицание перед r",
      "The hours are ___. (regular, negative prefix)",
      "irregular",
      "Сочетание ir и regular даёт rr."
    ],
    [
      "Приставка un-",
      "The shift is ___. (paid, negative prefix)",
      "unpaid",
      "С paid употребляем un-."
    ],
    [
      "Ошибочная интерпретация",
      "Did I ___ you? (mis + understand)",
      "misunderstand",
      "Приставка mis- пишется слитно."
    ],
    [
      "Удвоение на стыке",
      "The training was ___. (un + necessary)",
      "unnecessary",
      "В un и necessary есть по одной n."
    ]
  ],
  "task": "Сообщите наставнику, что вы пересмотрели решение, не собираетесь увольняться и готовы заново подписать соглашение о графике.",
  "model": "I’ve reconsidered my decision. I don’t intend to resign. I’m ready to re-sign the agreement on working hours."
},
{
  "title": "Как записывать измерения в отчёте",
  "theory": "В измерениях следуйте единому стандарту. Здесь применяем запись СИ с пробелом между числом и обозначением единицы. Внутри символа не появится ни пробела, ни окончания множественного числа. Регистр важен, поскольку m может обозначать метр или приставку «милли-», а M как приставка обозначает «мега-». В англоязычном отчёте используем десятичную точку и ноль перед дробью.",
  "contrast": "Сравните 30 °C для температуры и 30° для плоского угла. В обозначении градуса Цельсия между ° и C пробела нет. Перед всем символом единицы температуры ставим пробел.",
  "items": [
    [
      "Множественное число единицы",
      "The route was ___ long. (5 kilometres, SI symbol)",
      "5 km",
      "После km не ставим s."
    ],
    [
      "Символ минуты",
      "Each trial lasted ___. (12 minutes, symbol)",
      "12 min",
      "После числа пробел, символ min без точки."
    ],
    [
      "Секунды и регистр",
      "The delay was ___. (4 seconds, SI)",
      "4 s",
      "Строчная s обозначает секунду."
    ],
    [
      "Милли- перед секундой",
      "The pulse lasted ___. (8 milliseconds)",
      "8 ms",
      "Приставка присоединяется вплотную."
    ],
    [
      "Миллилитр с L",
      "Each cup held ___. (250 millilitres, use L)",
      "250 mL",
      "У m нижний регистр, у L верхний по условию."
    ],
    [
      "Температура Цельсия",
      "The reading was ___. (20 degrees Celsius, SI symbols)",
      "20 °C",
      "Пробел только перед символом °C."
    ],
    [
      "Угол в градусах",
      "Rotate the device by ___. (45 degrees, use °)",
      "45°",
      "Знак углового градуса примыкает к числу."
    ],
    [
      "Десятичная доля",
      "The mean was ___ m. (half a metre, decimal)",
      "0.5",
      "Перед точкой пишем ноль."
    ],
    [
      "Квадратные метры",
      "The room covers ___. (18 square metres, use ²)",
      "18 m²",
      "Степень относится к m."
    ],
    [
      "Скорость без пробелов у черты",
      "The average was ___. (2 metres per second, use /)",
      "2 m/s",
      "Делим обозначения единиц."
    ],
    [
      "Частота в герцах",
      "The rate was ___. (60 hertz, symbol)",
      "60 Hz",
      "В символе Hz первая буква прописная."
    ],
    [
      "Мегагерцы",
      "The signal was at ___. (3 megahertz)",
      "3 MHz",
      "Прописная M перед Hz означает мега-."
    ]
  ],
  "task": "Запишите в трёх английских предложениях результаты пилота для 12 человек. Укажите длительность 25 минут, температуру 21,5 градуса Цельсия и ограничение выборки.",
  "model": "We observed 12 volunteers for 25 min. The room temperature was 21.5 °C. These volunteers represent one site only."
},
{
  "title": "Причина задержки и суффиксы -able, -ible",
  "theory": "Прилагательное со значением возможности часто строится с -able от знакомого глагола, например prevent → preventable. Написание -ible характерно для ряда устойчивых основ, иногда трудных для узнавания. Проверка по самостоятельному глаголу помогает лишь как догадка. У access есть глагольное употребление, но пишут accessible. В документах о сбоях предварительно составьте список ключевых терминов.",
  "contrast": "В The delay was avoidable автор утверждает, что задержку можно было предотвратить. В The cause is identifiable речь о возможности установить причину. Перед -able в identify меняется y, у avoid основа остаётся целой.",
  "items": [
    [
      "Основа avoid",
      "Was the delay ___? (avoid + able/ible)",
      "avoidable",
      "После avoid добавляем able."
    ],
    [
      "Предотвратимость",
      "The loss was ___. (prevent + able/ible)",
      "preventable",
      "Видна основа prevent."
    ],
    [
      "Отслеживаемость",
      "The change is ___. (trace + able/ible)",
      "traceable",
      "Сохраняем e для чтения c."
    ],
    [
      "Установление по признакам",
      "The sender is ___. (identify + able/ible)",
      "identifiable",
      "Конечная y меняется на i."
    ],
    [
      "Надёжность источника",
      "Is this account ___? (rely + able/ible)",
      "reliable",
      "Вместо y пишем i и able."
    ],
    [
      "Доступность журнала",
      "The log was ___. (access + able/ible)",
      "accessible",
      "После двойной s пишем ible."
    ],
    [
      "Читаемость записи",
      "The note is ___. (leg + able/ible)",
      "legible",
      "Пишем legible с i."
    ],
    [
      "Видимость даты",
      "The date is ___. (vis + able/ible)",
      "visible",
      "В visible обе гласные до b — i."
    ],
    [
      "Обратимость решения",
      "The change is ___. (reverse + able/ible)",
      "reversible",
      "После revers следует ible."
    ],
    [
      "Зона ответственности",
      "Who was ___? (respons + able/ible)",
      "responsible",
      "После respons пишем ible."
    ],
    [
      "Допустимость объяснения",
      "That account is ___. (plaus + able/ible)",
      "plausible",
      "Принято написание plausible."
    ],
    [
      "Невозможность проверки",
      "The claim is ___. (un + verify + able)",
      "unverifiable",
      "В verify конечная y переходит в i."
    ]
  ],
  "task": "Составьте запись о сбое. Документ читается, причина пока не установлена, предотвратимость неизвестна. Введите legible и avoidable.",
  "model": "The scanned log is legible. We have not identified the cause. We cannot yet say whether the delay was avoidable."
},
{
  "title": "Существительные в публичном решении",
  "theory": "В повестках часто встречаются существительные на -tion, -sion, -ssion и -ment. Произношение нескольких окончаний почти совпадает. Восстановите семейство слова и выделите то, что меняется. Например, у decide и decision общая часть deci-, а у discuss и discussion видна вся основа discuss. В английском нет одного правила для всех семей. Сверяйте написание вместе со статусом действия.",
  "contrast": "Consultation говорит о сборе мнений, approval — об одобрении. В первом слове к consult присоединяется ation, во втором approve теряет e перед al. Без этой разницы проект легко представить принятым.",
  "items": [
    [
      "Семья consult",
      "The ___ ended yesterday. (consult, process noun)",
      "consultation",
      "К consult добавляем ation."
    ],
    [
      "Семья decide",
      "We await a ___. (decide, noun)",
      "decision",
      "В decision перед ion пишем s."
    ],
    [
      "Семья discuss",
      "The ___ is public. (discuss, noun)",
      "discussion",
      "Обе s остаются перед ion."
    ],
    [
      "Семья permit",
      "The team needs ___. (permit, noun ending in -ion)",
      "permission",
      "Конечная t уступает место ss."
    ],
    [
      "Семья revise",
      "We requested a ___. (revise, noun in -ion)",
      "revision",
      "Отбрасываем e перед ion."
    ],
    [
      "Семья implement",
      "The plan awaits ___. (implement, noun)",
      "implementation",
      "В середине сохраняем ment."
    ],
    [
      "Семья recommend",
      "Each ___ needs a vote. (recommend, noun)",
      "recommendation",
      "Одна c и две m."
    ],
    [
      "Семья publish",
      "The date of ___ is unknown. (publish, noun in -tion)",
      "publication",
      "Основа меняется на public-."
    ],
    [
      "Семья approve",
      "We await formal ___. (approve, noun)",
      "approval",
      "Перед al немая e исчезает."
    ],
    [
      "Семья assess",
      "The ___ is online. (assess, noun in -ment)",
      "assessment",
      "Обе пары ss сохраняются."
    ],
    [
      "Семья announce",
      "Read the ___. (announce, noun)",
      "announcement",
      "Перед ment оставляем e."
    ],
    [
      "Семья responsible",
      "Who has ___ for this? (responsible, noun)",
      "responsibility",
      "Окончание ible меняется на ibility."
    ]
  ],
  "task": "Выпустите короткое пояснение. Обсуждение завершено, рекомендации опубликованы, решения пока нет. Используйте consultation, recommendations и decision.",
  "model": "The consultation has closed. The panel has published its recommendations. No decision has been made."
},
{
  "title": "Протокол и знаки прямой речи",
  "theory": "В этом протоколе используем американскую пунктуацию прямой речи и двойные кавычки. При обычном глаголе речи перед самостоятельной репликой ставим запятую. Если после утверждения идут слова автора, запятая попадает внутрь кавычек, глагол речи начинается со строчной. Вопросительный знак внутри цитаты сохраняется. В косвенном вопросе знак в конце зависит от всего предложения.",
  "contrast": "В She asked, “Is Friday possible?” сохранены её слова. В She asked whether Friday was possible перед whether нет запятой и в конце стоит точка. Косвенный пересказ не означает согласия на пятницу.",
  "items": [
    [
      "Перед прямой репликой",
      "Lee ___ “We can wait.” (said)",
      "said,",
      "После глагола речи запятая."
    ],
    [
      "Прописная в реплике",
      "Jo said, “___ agree.” (we)",
      "We",
      "Самостоятельная реплика начинается с прописной."
    ],
    [
      "Запятая внутри кавычек",
      "“I ___” Lee said. (agree)",
      "agree,",
      "Запятая перед закрывающей кавычкой."
    ],
    [
      "Вопрос внутри кавычек",
      "“Can we ___” she asked. (wait)",
      "wait?",
      "Вопрос принадлежит собеседнице."
    ],
    [
      "Строчная после вопроса",
      "“Why?” ___ asked. (She)",
      "she",
      "Это продолжение авторской рамки."
    ],
    [
      "Следующее действие",
      "“Why?” ___ closed the file. (she)",
      "She",
      "Начинается отдельное предложение с действием."
    ],
    [
      "Разрыв высказывания",
      "“We can,” Jo ___ “wait until Friday.” (said)",
      "said,",
      "Вставка завершается запятой."
    ],
    [
      "Продолжение одной реплики",
      "“We can,” Jo said, “___ until Friday.” (Wait)",
      "wait",
      "После вставки продолжается прежняя фраза."
    ],
    [
      "Пересказ с that",
      "He ___ that Friday was possible. (said)",
      "said",
      "Перед that запятая не нужна."
    ],
    [
      "Косвенный вопрос",
      "She asked when we could ___ (meet + punctuation)",
      "meet.",
      "Всё высказывание повествовательное."
    ],
    [
      "Прямой вопрос с вложением",
      "Do you know when we can ___ (meet + punctuation)",
      "meet?",
      "Вопрос задан всей фразой."
    ],
    [
      "Точка внутри кавычек",
      "Jo said, “I need more ___” (time, full stop)",
      "time.",
      "В принятом американском стиле точка внутри."
    ]
  ],
  "task": "Секретарь услышал «Can we meet on Friday?» и «I’ll check». Запишите вопрос как прямую речь и ответ как косвенную. Сохраните отсутствие договорённости.",
  "model": "Mia asked, “Can we meet on Friday?” Jo said he would check. No date was agreed."
},
{
  "title": "Похожие слова в описании поведения",
  "theory": "Когда вы передаёте чужую реакцию, звук плохо помогает выбрать форму. Сначала определите роль слова, затем его значение. После could в обычном сообщении о влиянии нужен глагол affect. После a measurable ожидается существительное effect. В специальной лексике встречаются существительное affect со значением эмоционального проявления и глагол effect в значении «осуществить». Контекст важнее мнемоники.",
  "contrast": "В Her silence affected the group молчание повлияло на группу. В We cannot measure its effect неизвестен масштаб влияния. Наличие существительного effect само по себе не доказывает причину.",
  "items": [
    [
      "Affect как действие",
      "Noise may ___ attention. (affect / effect, influence)",
      "affect",
      "Влиять — affect."
    ],
    [
      "Effect как результат",
      "We measured the ___. (affect / effect, result)",
      "effect",
      "Результат обозначен существительным effect."
    ],
    [
      "Affect в психологии",
      "The paper distinguishes mood from ___. (affect / effect, emotional expression)",
      "affect",
      "В терминологическом употреблении возможен affect."
    ],
    [
      "Effect как осуществление",
      "Can we ___ real change? (affect / effect, bring about)",
      "effect",
      "В значении «осуществить» глагол effect."
    ],
    [
      "Their перед существительным",
      "We heard ___ concerns. (their / there)",
      "their",
      "Притяжательная форма перед concerns."
    ],
    [
      "There в конструкции наличия",
      "Was ___ a pause? (their / there)",
      "there",
      "Вопрос образован от there was."
    ],
    [
      "They’re перед прилагательным",
      "I think ___ tired. (their / they’re)",
      "they're",
      "Можно восстановить they are."
    ],
    [
      "Краткое who is",
      "Do you know ___ leading the meeting? (whose / who’s)",
      "who's",
      "После who можно восстановить is."
    ],
    [
      "You’re в предположении",
      "Maybe ___ right. (your / you’re)",
      "you're",
      "Сочетание you are перед right."
    ],
    [
      "Then и than",
      "She waited longer ___ I did. (then / than)",
      "than",
      "Сравнение вводит than."
    ],
    [
      "Quiet и quite",
      "They were unusually ___. (quiet / quite)",
      "quiet",
      "После unusually требуется признак."
    ],
    [
      "Hear и here",
      "Did you ___ the answer? (hear / here)",
      "hear",
      "Глагол восприятия пишется hear."
    ]
  ],
  "task": "Опишите паузу в разговоре. Разделите наблюдение и догадку, используйте their, there и effect. Закончите вопросом.",
  "model": "There was a pause after their question. I don’t know what effect my reply had. How did it sound to you?"
},
{
  "title": "Дефис и стоимость предложения",
  "theory": "Перед существительным несколько слов могут образовать один признак. В этой главе соединяем их дефисом, если они читаются как единая характеристика. Единица времени в таком сочетании обычно в единственном числе. После существительного свободное сочетание часто распадается. Наречия на -ly, явно определяющие следующее слово, обычно обходятся без дефиса. Устойчивые термины сверяйте по словарю.",
  "contrast": "В a six-month contract выделена длительность как единый признак. В The contract runs for six months возвращаются пробел и окончание s. Такой же переход можно увидеть в предложении об оплате по часам.",
  "items": [
    [
      "Месяц в определении",
      "We offer a ___ plan. (six + months)",
      "six-month",
      "Между частями дефис, у month нет s."
    ],
    [
      "Месяцы после for",
      "It runs for ___. (six + month)",
      "six months",
      "Возвращается множественное число."
    ],
    [
      "Несколько частей числительного",
      "We need a ___ trial. (twenty four hours, use words)",
      "twenty-four-hour",
      "Оба стыка отмечены дефисом."
    ],
    [
      "Фиксированная цена",
      "Choose a ___ contract. (fixed + price)",
      "fixed-price",
      "Один признак перед contract."
    ],
    [
      "Свободное сочетание с ценой",
      "We agreed on a ___. (fixed + price)",
      "fixed price",
      "Price стало главным словом."
    ],
    [
      "Длительная перспектива",
      "Consider the ___ costs. (long + term)",
      "long-term",
      "Оба компонента относятся к costs."
    ],
    [
      "Срок после in",
      "It costs less in the ___. (long + term)",
      "long term",
      "После the term остаётся существительным."
    ],
    [
      "Наречие на -ly",
      "It is a ___ option. (carefully + priced)",
      "carefully priced",
      "Carefully явно относится к priced."
    ],
    [
      "Well перед причастием",
      "It is a ___ offer. (well + designed, hyphenate)",
      "well-designed",
      "Составной признак перед offer."
    ],
    [
      "Well после связки",
      "The offer is ___. (well + designed, open form)",
      "well designed",
      "Принята раздельная запись после is."
    ],
    [
      "Доли перед существительным",
      "We request a ___ majority. (two + thirds)",
      "two-thirds",
      "Дробь словами соединяем дефисом."
    ],
    [
      "Возраст продукта",
      "Review the ___ policy. (two years old)",
      "two-year-old",
      "Два дефиса, year в единственном числе."
    ]
  ],
  "task": "Сопоставьте фиксированную цену шестимесячного договора и гибкий тариф на три месяца. Один срок дайте перед существительным, второй после глагола.",
  "model": "We offer a six-month contract at a fixed price. The flexible plan runs for three months."
},
{
  "title": "Что скрывается за сокращением",
  "theory": "В разборе ошибок последовательность звуков could’ve нередко принимают за could of. В полной форме после модального глагола стоит have перед причастием. В условных конструкциях ’d может обозначать had или would. Смотрите на форму следующего глагола. Там, где двойное сокращение мешает точности, разверните его в полную форму. В заданиях ниже сокращайте только указанные слова.",
  "contrast": "В If I’d checked речь о несостоявшейся проверке, ’d раскрывается как had. В I’d check it again та же запись перед основной формой означает would. Без соседнего глагола выбор был бы догадкой.",
  "items": [
    [
      "Модальный could с have",
      "We ___ checked. (shorten could have)",
      "could've",
      "Апостроф заменяет ha."
    ],
    [
      "Модальный should с have",
      "I ___ called. (shorten should have)",
      "should've",
      "В конце остаётся ve."
    ],
    [
      "Модальный would с have",
      "We ___ agreed. (shorten would have)",
      "would've",
      "Вспомогательный глагол — have."
    ],
    [
      "Модальный might с have",
      "It ___ worked. (shorten might have)",
      "might've",
      "К might присоединяется ’ve."
    ],
    [
      "Ошибка could of",
      "I could ___ asked. (of / have)",
      "have",
      "Перед asked требуется have."
    ],
    [
      "Раскрытие ’d перед checked",
      "If ___ checked, I’d know. (expand I’d)",
      "I had",
      "Checked здесь причастие."
    ],
    [
      "Раскрытие ’d перед check",
      "___ check again. (expand I’d)",
      "I would",
      "Основная форма check следует за would."
    ],
    [
      "Условная часть с we",
      "If ___ known, we’d have acted. (shorten we had)",
      "we'd",
      "От had остаётся d."
    ],
    [
      "Условное следствие с they",
      "___ have told us. (shorten They would)",
      "They'd",
      "Апостроф предшествует d."
    ],
    [
      "Краткое отрицание had",
      "I ___ noticed. (shorten had not)",
      "hadn't",
      "Had сохраняется целиком перед n’t."
    ],
    [
      "Краткое отрицание would",
      "I ___ have signed. (shorten would not)",
      "wouldn't",
      "После would добавляется n’t."
    ],
    [
      "Два сокращения подряд",
      "I ___ gone. (expand wouldn’t’ve)",
      "would not have",
      "Восстанавливаем not и have."
    ]
  ],
  "task": "Сначала напишите коллеге, что могли заметить ошибку. Затем объясните, что сделали бы сейчас. Раскройте обе конструкции в формальной версии.",
  "model": "I could’ve caught the error. I’d check the figures again. In full, I could have caught the error. I would check the figures again."
},
{
  "title": "Границы аргумента и переходы",
  "theory": "Аргумент начинается с правильного членения мысли. Если у каждой части есть собственное подлежащее и сказуемое, одной запятой обычно недостаточно. В этой главе пользуемся точкой с запятой перед however и therefore между самостоятельными частями. Внутри предложения вводное however отделяем парой запятых. Двоеточие ставим после законченной части перед её раскрытием. Название знака дано в подсказке, если возможны другие решения.",
  "contrast": "В The trial was short, but it was useful части соединяет союз. В The trial was short. However, it was useful второе предложение открывает наречие. Одной замены but на however без смены пунктуации недостаточно.",
  "items": [
    [
      "Точка с запятой перед however",
      "Costs ___ however, delays fell. (rose + semicolon)",
      "rose;",
      "Связаны две самостоятельные части."
    ],
    [
      "Запятая после however",
      "Costs rose. ___ delays fell. (however)",
      "However,",
      "Вводное наречие открывает предложение."
    ],
    [
      "Парное however слева",
      "The ___ however, was small. (sample)",
      "sample,",
      "Открываем вставку."
    ],
    [
      "Парное however справа",
      "The sample, ___ was small. (however)",
      "however,",
      "Закрываем вставку."
    ],
    [
      "Therefore между частями",
      "Demand ___ therefore, we extended the trial. (grew + semicolon)",
      "grew;",
      "Перед самостоятельной частью сильная граница."
    ],
    [
      "Therefore в сказуемом",
      "We should ___ continue. (therefore, integrated)",
      "therefore",
      "Внутри глагольной группы вводного обособления нет."
    ],
    [
      "Двоеточие перед перечнем",
      "We need two ___ time and staff. (resources + colon)",
      "resources:",
      "Перед перечислением законченная мысль."
    ],
    [
      "Перечень после глагола",
      "We ___ time and staff. (need)",
      "need",
      "Дополнение не отделяем от need."
    ],
    [
      "Пример в начале",
      "___ costs fell in May. (for example)",
      "For example,",
      "После вводного сочетания ставим запятую."
    ],
    [
      "Such as перед примерами",
      "Consider costs such ___ rent and fees. (as)",
      "as",
      "Не разрываем such as и его дополнение."
    ],
    [
      "Союз yet",
      "The trial was ___ yet it failed. (cheap, comma)",
      "cheap,",
      "Отделяем второе самостоятельное сообщение."
    ],
    [
      "Переход к выводу",
      "___ we support a pilot. (in conclusion)",
      "In conclusion,",
      "Запятая охватывает вводную группу."
    ]
  ],
  "task": "Защитите короткий пилот. Дайте два основания после двоеточия и отдельное ограничение с However.",
  "model": "The pilot has two advantages: low cost and quick feedback. However, one week will tell us little about long-term use."
},
{
  "title": "Как разделить сложный научный термин",
  "theory": "В вопросе исследования распакуйте цепочку существительных справа налево. Последнее слово обычно называет предмет, левые уточняют его вид. Устойчивые сочетания data collection и attendance rate здесь пишутся раздельно. Дефис помогает объединить несколько слов в один признак, но не устраняет всякую неоднозначность. Если возможны разные отношения между понятиями, раскройте их через of, for или by.",
  "contrast": "Сравните student attendance records и student-recorded attendance. В первом случае это записи о посещаемости студентов. Во втором студенты сами фиксировали посещаемость, и дефис помогает увидеть действующее лицо.",
  "items": [
    [
      "Тип сбора",
      "We revised our ___ methods. (data + collection, open)",
      "data collection",
      "В принятой записи термин состоит из двух слов."
    ],
    [
      "Уровень посещаемости",
      "The ___ fell. (attendance + rate)",
      "attendance rate",
      "Главное существительное rate."
    ],
    [
      "Курс обучения",
      "We contacted ___ students. (first + year)",
      "first-year",
      "Два слова вместе характеризуют студентов."
    ],
    [
      "Стадия обучения после in",
      "They were in their ___. (first + year)",
      "first year",
      "Year стало главным словом."
    ],
    [
      "Формат занятия",
      "We observed ___ classes. (in + person)",
      "in-person",
      "Признак стоит перед classes."
    ],
    [
      "Формат после глагола",
      "They attended ___. (in + person)",
      "in person",
      "Обстоятельство пишется раздельно."
    ],
    [
      "Самооценка участника",
      "We used ___ attendance. (self + reported)",
      "self-reported",
      "Определение с self- требует дефиса."
    ],
    [
      "Способ измерения",
      "Compare ___ estimates. (survey + based)",
      "survey-based",
      "Один признак перед estimates."
    ],
    [
      "Канал связи",
      "We sent a ___. (text + message)",
      "text message",
      "Термин из двух существительных."
    ],
    [
      "Действующее лицо при причастии",
      "We used ___ data. (tutor + recorded)",
      "tutor-recorded",
      "Дефис отличает источник действия."
    ],
    [
      "Поперечный срез",
      "The team chose a ___ design. (cross + sectional)",
      "cross-sectional",
      "Устойчивое прилагательное с дефисом."
    ],
    [
      "Слово questionnaire",
      "Each group received a ___. (question + naire)",
      "questionnaire",
      "На стыке две n."
    ]
  ],
  "task": "Составьте исследовательский вопрос о напоминаниях и посещаемости очных занятий студентами первого курса. Отдельно уточните источник данных, чтобы авторство записи было ясно.",
  "model": "Do text reminders affect attendance at in-person classes among first-year students? Tutors record attendance after each class."
},
{
  "title": "Цитата, парафраз и ссылка в тексте",
  "theory": "Внутритекстовые ссылки здесь оформлены по APA 7. Фамилия может войти в синтаксис предложения, тогда год идёт рядом в скобках. В другом варианте фамилия и год помещаются в общие скобки и разделяются запятой. Для короткой дословной цитаты из нумерованного источника добавьте страницу. Чужая мысль в пересказе тоже требует указания автора. Все примеры источников в заданиях вымышлены.",
  "contrast": "В Lee (2024) reported a decline автор стал подлежащим. В Participation fell (Lee, 2024) источник помещён в конец. При такой ссылке точка завершает предложение за закрывающей скобкой.",
  "items": [
    [
      "Фамилия в тексте",
      "Lee ___ found a gap. (2022, APA)",
      "(2022)",
      "В скобках остаётся год."
    ],
    [
      "Ссылка целиком",
      "Costs rose ___. (Lee 2022, parenthetical APA)",
      "(Lee, 2022)",
      "Фамилию и год разделяет запятая."
    ],
    [
      "Два автора в тексте",
      "Lee ___ Park (2021) agreed. (APA, and / &)",
      "and",
      "В английском предложении используется and."
    ],
    [
      "Два автора в скобках",
      "We found a gap (Lee ___ Park, 2021). (APA, and / &)",
      "&",
      "В скобочной ссылке нужен амперсанд."
    ],
    [
      "Трое авторов",
      "Kim ___ (2024) reported a rise. (three authors, APA, no ambiguity)",
      "et al.",
      "Сокращается al., после et точки нет."
    ],
    [
      "Запятая после et al.",
      "Costs fell (Kim et ___ 2024). (APA, complete al)",
      "al.,",
      "Точка сокращения сохраняется перед запятой."
    ],
    [
      "Одна страница",
      "Lee (2024) called it “rare” (___). (page 9, APA)",
      "p. 9",
      "После p. нужен пробел."
    ],
    [
      "Две страницы",
      "Lee (2024) noted “a marked rise” (___). (pages 8 to 9, APA, en dash)",
      "pp. 8–9|pp. 8-9",
      "Для нескольких страниц используется pp."
    ],
    [
      "Нет даты",
      "Lee (___) discussed access. (APA, no date)",
      "n.d.",
      "В английском сокращении две точки."
    ],
    [
      "Две работы в скобках",
      "Both agreed (Kim, ___ Lee, 2021). (2020, APA)",
      "2020;",
      "Работы разных авторов разделены точкой с запятой."
    ],
    [
      "Две работы одного автора",
      "Lee (___) compared costs. (2020 and 2021, APA)",
      "2020, 2021",
      "При общей фамилии перечисляются годы через запятую."
    ],
    [
      "Точка после ссылки",
      "It was “rare” (Lee, 2024, p. ___ (9, close statement)",
      "9).",
      "Сначала закрываем ссылку, затем ставим точку."
    ]
  ],
  "task": "Учебный источник — Kim, 2023, страница 8. Автор пишет “six participants felt rushed”. Дайте короткую цитату и парафраз с числом участников и ссылками APA.",
  "model": "Kim (2023) reported that “six participants felt rushed” (p. 8). Six respondents felt they had too little time (Kim, 2023)."
},
{
  "title": "Проценты, графики и точность записи",
  "theory": "В этой главе действует редакционное правило отчёта. Символ процента примыкает к числу, десятичный разделитель — точка, тысячи отделены запятой. В технических публикациях по СИ перед процентом может требоваться пробел. В тексте различайте относительное изменение и разницу в процентных пунктах. У диапазона проверьте обе границы и единицу. Если пишете from, вторую границу вводите словом to.",
  "contrast": "От 40% до 50% — это 10 percentage points, или 25% относительно начальных 40%. В 25% increase символ относится к величине изменения. В an increase to 50% он относится к новому уровню.",
  "items": [
    [
      "Примыкание процента",
      "The share reached ___. (48 percent, symbol)",
      "48%",
      "В отчёте перед % нет пробела."
    ],
    [
      "Десятичный процент",
      "The rate was ___. (12 and a half percent, decimal symbol form)",
      "12.5%",
      "Между 12 и 5 точка."
    ],
    [
      "Разделитель тысяч",
      "We contacted ___ people. (12500, grouped)",
      "12,500",
      "Группируем справа по три цифры."
    ],
    [
      "Дробь и разряды",
      "The estimate was ___ hours. (1250 and a half, grouped decimal)",
      "1,250.5",
      "Запятая для разрядов, точка для дроби."
    ],
    [
      "Значащий ноль",
      "The mean was ___ hours. (3.4, two decimal places)",
      "3.40",
      "В заданной точности два знака."
    ],
    [
      "Диапазон с повтором знака",
      "The range was ___. (20 to 25 percent, en dash, both symbols)",
      "20%–25%|20%-25%",
      "У обеих границ явная единица."
    ],
    [
      "From и to",
      "Rates rose from 18% ___ 23%. (to / –)",
      "to",
      "При from ставим to."
    ],
    [
      "Between и and",
      "The rate was between 10% ___ 15%. (to / and)",
      "and",
      "Вторая граница с and."
    ],
    [
      "Запись пунктов",
      "The rate rose from 20% to 24%, up ___. (digit and full unit)",
      "4 percentage points",
      "Вычитаем исходную долю."
    ],
    [
      "Относительный прирост",
      "From 20% to 24%, the relative rise was ___. (symbol)",
      "20%",
      "Четыре пункта делим на исходные двадцать."
    ],
    [
      "Номер рисунка",
      "See ___ for rates. (figure 2, capitalise label)",
      "Figure 2",
      "Внутренняя метка с прописной и пробелом."
    ],
    [
      "Номер таблицы",
      "The totals appear in ___. (table 3, capitalise label)",
      "Table 3",
      "Номер следует за прописной меткой."
    ]
  ],
  "task": "Участие выросло с 30 человек из 60 до 45 из 75. Запишите оба процента, разницу в пунктах и относительный рост доли.",
  "model": "Participation rose from 50% (30 of 60) to 60% (45 of 75). The rise was 10 percentage points, or 20% relative to the original rate."
},
{
  "title": "Где заканчивается оговорка",
  "theory": "Ограничение вывода может быть частью утверждения либо вставным замечанием. Вводное however обособляйте, но в however small the change слово however образует единую группу с прилагательным. Короткие наречия вроде probably внутри сказуемого обычно не требуют запятых. Если суждение верно лишь для одной группы, дайте границы рядом с самим утверждением. Скобки способны визуально ослабить важное условие.",
  "contrast": "В The gain was modest, however слово however добавляет возражение. В However modest the gain, it matters to us фраза означает «как бы ни был мал выигрыш». Запятая после первого слова нарушила бы эту связь.",
  "items": [
    [
      "However перед признаком",
      "___ small the gain, it matters. (however)",
      "However",
      "Внутри уступительной группы нет запятой."
    ],
    [
      "Конец уступки",
      "However strong the ___ uncertainty remains. (trend)",
      "trend,",
      "Закрываем всю уступительную часть."
    ],
    [
      "Конечное however",
      "The effect was ___ however. (small)",
      "small,",
      "Обособляем добавочное возражение."
    ],
    [
      "Вероятность внутри сказуемого",
      "The change will ___ last. (probably)",
      "probably",
      "Обычное наречие включено в сказуемое."
    ],
    [
      "Наречие перед признаком",
      "The groups were ___ similar. (broadly)",
      "broadly",
      "Наречие уточняет similar."
    ],
    [
      "Оговорка о данных",
      "Given these ___ we cannot generalise. (limits)",
      "limits,",
      "Начальная рамка завершается запятой."
    ],
    [
      "Точка зрения",
      "In my ___ this is premature. (view)",
      "view,",
      "Выделяем вводное сочетание."
    ],
    [
      "Оговорка о знании",
      "As far as we ___ no one withdrew. (know)",
      "know,",
      "Закончилась вводная часть."
    ],
    [
      "Поправка в скобках",
      "The effect ___ disappeared. (if any, use parentheses)",
      "(if any)",
      "Парные знаки охватывают оговорку."
    ],
    [
      "Вставное of course",
      "This is, ___ uncertain. (of course)",
      "of course,",
      "Закрываем обе вводные составляющие одной запятой."
    ],
    [
      "Условная уступка",
      "Even if the effect is ___ replication matters. (real)",
      "real,",
      "Запятая после целой части с even if."
    ],
    [
      "Статус сообщения",
      "According to the ___ access improved. (report)",
      "report,",
      "Начальное указание источника отделено."
    ]
  ],
  "task": "Отметьте ограничение результата малой выборкой. Используйте вводное however и конструкцию however promising. Оставьте причину сомнения в основном тексте.",
  "model": "The results look encouraging. However, the sample was small. However promising these results seem, we need a larger trial."
},
{
  "title": "Условные обозначения в договоре",
  "theory": "В учебном договоре стороны обозначены как the Studio и the Partner. Заглавная буква здесь маркирует определённый термин, поэтому обычные studio и partner сохраняют строчную в общих описаниях. Перед перечислением установите, охватывает ли исключение один пункт или весь список. Внутренние ссылки оформляем как clause 3.2 и Schedule A. У реального документа приоритет имеет принятый сторонами способ обозначения разделов.",
  "contrast": "Сравните The Partner may share the Report и A partner may share a report. Первая фраза использует определения документа, вторая оставляет оба существительных общими. Одна прописная буква без определения ещё не объясняет права сторон.",
  "items": [
    [
      "Определённая сторона",
      "The ___ may publish. (partner, defined party)",
      "Partner",
      "Заглавная маркирует термин."
    ],
    [
      "Описание третьего лица",
      "Ask a local ___. (partner, generic)",
      "partner",
      "Это произвольный участник."
    ],
    [
      "Определённый объект",
      "Attach the ___. (report, defined document)",
      "Report",
      "Воспроизводим согласованное обозначение."
    ],
    [
      "Согласие студии",
      "We need the ___ consent. (Studio, possessive)",
      "Studio's",
      "Прописная сохраняется перед ’s."
    ],
    [
      "Ссылка на пункт",
      "See ___. (Clause 3.2, house style)",
      "clause 3.2",
      "Внутри текста clause со строчной."
    ],
    [
      "Ссылка на приложение",
      "Use ___. (schedule a, house style)",
      "Schedule A",
      "В принятой форме две прописные."
    ],
    [
      "Подпункт",
      "See clause ___. (4, subclause b, parentheses, no space)",
      "4(b)",
      "Буква вплотную после номера."
    ],
    [
      "Определение третьей стороны",
      "Exclude ___ data. (third + party)",
      "third-party",
      "Дефис объединяет признак."
    ],
    [
      "Самостоятельное название стороны",
      "Send it to a ___. (third + party)",
      "third party",
      "Здесь party — существительное."
    ],
    [
      "Условная вставка",
      "We may, with written ___ share the report. (consent)",
      "consent,",
      "Закрываем обособленное условие."
    ],
    [
      "Исключение в конце",
      "We may share it ___ the Studio objects. (unless / un less)",
      "unless",
      "Союз пишется слитно. Перед конечным условием запятой нет."
    ],
    [
      "Субъект и разрешение",
      "The Partner named in Schedule ___ may apply. (A)",
      "A",
      "После целой группы подлежащего запятая не нужна."
    ]
  ],
  "task": "В кратком письме процитируйте условные роли Studio и Partner. Партнёр может передать отчёт с письменного согласия студии. Исключите исходные файлы и сошлитесь на пункт 3.2.",
  "model": "Under clause 3.2, the Partner may share the Report with the Studio’s written consent. This permission excludes raw files."
},
{
  "title": "Официальные названия в публичной записке",
  "theory": "Вымышленное учреждение в этой главе называется Department for Urban Access, программа — Open Streets Fund. Пишите полные обозначения так, как они утверждены. Для повторного общего упоминания редакция выбрала the department и the fund. Строчная буква нужна и при описании направления работы. Различайте официальные имена и обозначения сторон света. Сокращения вводите при первом упоминании, если они понадобятся повторно.",
  "contrast": "В The Open Streets Fund supports local councils сохранено название программы. В Several funds support local councils слово funds обозначает тип программы. Смена регистра связана с изменением референции.",
  "items": [
    [
      "Полное ведомство",
      "Contact the ___. (department for urban access, full name)",
      "Department for Urban Access",
      "Регистр задан названием учреждения."
    ],
    [
      "Служебное for",
      "The Department ___ Urban Access replied. (For)",
      "for",
      "Короткий предлог в этом имени строчный."
    ],
    [
      "Сокращённое упоминание ведомства",
      "The ___ replied. (department, generic)",
      "department",
      "Редакция выбрала строчную."
    ],
    [
      "Название фонда",
      "Apply to the ___. (open streets fund, proper name)",
      "Open Streets Fund",
      "Все три слова в названии прописные."
    ],
    [
      "Тип финансирования",
      "We need an emergency ___. (Fund)",
      "fund",
      "Общее название фонда."
    ],
    [
      "Введение аббревиатуры",
      "The Department for Urban Access ___ replied. (DUA, parentheses)",
      "(DUA)",
      "При первом упоминании ставим скобки."
    ],
    [
      "Аббревиатура без точек",
      "Ask ___ for data. (D.U.A., omit stops)",
      "DUA",
      "Инициалы ведомства соединены."
    ],
    [
      "Множественное у NGO",
      "Three ___ attended. (NGO, plural)",
      "NGOs",
      "К аббревиатуре добавляется строчная s."
    ],
    [
      "Административная должность",
      "Our ___ attended. (Mayor, generic)",
      "mayor",
      "Общая должность со строчной."
    ],
    [
      "Титул перед фамилией",
      "We invited ___. (mayor ross, title before name)",
      "Mayor Ross",
      "Титул перед фамилией прописной."
    ],
    [
      "Географическое направление",
      "The road runs ___. (North, compass direction)",
      "north",
      "Направление в обычном описании строчное."
    ],
    [
      "Имя региона",
      "The plan covers ___. (northern ireland)",
      "Northern Ireland",
      "Оба слова входят в имя региона."
    ]
  ],
  "task": "Представьте Department for Urban Access и Open Streets Fund. Введите сокращение DUA. Потом используйте общее обозначение программы и уточните, что решение пока обсуждается.",
  "model": "The Department for Urban Access (DUA) manages the Open Streets Fund. The fund is under review. DUA has not announced a decision."
},
{
  "title": "Пауза, вставка и эмоциональное ударение",
  "theory": "Пауза в речи может стать запятой, скобками, тире или точкой. Сначала определите, возвращается ли автор к начатой конструкции. В этой главе для вставки редакция выбрала короткое тире с пробелами по австралийскому стилю. В американском наборе часто встречается длинное тире без пробелов. Дефис внутри слова выполняет другую работу. В заданиях с точными знаками нужный символ указан в подсказке.",
  "contrast": "В She called (eventually) деталь отодвинута в сторону. В She called – eventually та же деталь получает финальное ударение. Иронию здесь можно предположить, но для уверенного вывода нужен контекст.",
  "items": [
    [
      "Отложенное дополнение",
      "I agreed ___ reluctantly. (then with a following spaced dash –)",
      "then –",
      "После then оставляем пробел перед тире."
    ],
    [
      "Открытие вставки тире",
      "His ___ for once – sounded sincere. (reply and spaced –)",
      "reply –",
      "Обозначаем начало вставки."
    ],
    [
      "Закрытие вставки тире",
      "He – for ___ said nothing. (once and spaced –)",
      "once –",
      "Отделяем возврат к основной части."
    ],
    [
      "Длинное тире без пробелов",
      "I ___ (called and twice, join with — and end with a period)",
      "called—twice.",
      "В указанном стиле длинное тире примыкает."
    ],
    [
      "Вставка в скобках",
      "I waited ___ outside. (as usual, parentheses)",
      "(as usual)",
      "Внутри скобок нет краевых пробелов."
    ],
    [
      "Точка после скобки",
      "We spoke ___ (at last, parentheses, end statement)",
      "(at last).",
      "Скобки входят в предложение."
    ],
    [
      "Самостоятельная ремарка",
      "We parted. ___ (I was relieved, full sentence in parentheses)",
      "(I was relieved.)",
      "Точка отдельного предложения внутри скобок."
    ],
    [
      "Мягкая вставка",
      "She ___ I think, tired. (was, use commas)",
      "was,",
      "Начало вставки требует первой запятой."
    ],
    [
      "Финальный вопрос",
      "You ___ didn’t you? (called)",
      "called,",
      "Запятая отделяет вопросительный хвост."
    ],
    [
      "Вводное yes",
      "___ I remember. (yes)",
      "Yes,",
      "Ответ отделяется от продолжения."
    ],
    [
      "Замечание через обращение",
      "I wish you had ___ Lee. (called)",
      "called,",
      "Имя здесь обращение."
    ],
    [
      "Дефис внутри реплики",
      "It was a ___ apology. (half + hearted)",
      "half-hearted",
      "Дефис соединяет части прилагательного."
    ]
  ],
  "task": "Сообщите о долгожданном звонке в двух версиях. Сначала заключите время ожидания в скобки. Затем перенесите его в конец после тире. Укажите по-английски, где ожидание заметнее.",
  "model": "She called (after a week) to apologise. She called to apologise – after a week. The second version draws attention to the wait."
},
{
  "title": "Библиография научной статьи",
  "theory": "В этом разделе применяется APA 7 для журнальной статьи. В записи идут фамилии и инициалы, год, название статьи, название журнала, том с выпуском, страницы и DOI при наличии. В названии статьи прописную получают первое слово, начало подзаголовка и собственные имена. Название журнала сохраняет принятый регистр. В печатной версии курсивом выделяют журнал и том. В полях проверяется только текстовая часть записи.",
  "contrast": "Сравните заголовок статьи Work and rest: A short study и название журнала Journal of Work and Rest. После двоеточия начинается подзаголовок. В названии журнала смысловые слова сохраняют прописные буквы.",
  "items": [
    [
      "Инверсия имени автора",
      "___ (2025). Access. (Rae Cole, APA)",
      "Cole, R.",
      "Фамилия перед инициалом, между ними запятая."
    ],
    [
      "Два инициала",
      "Cole, ___ (2025). Access. (Rae May, APA)",
      "R. M.",
      "После каждой буквы точка."
    ],
    [
      "Последний соавтор",
      "Cole, R., ___ Bell, N. (2025). Access. (and / &, APA)",
      "&",
      "Перед последним автором амперсанд."
    ],
    [
      "Год как элемент",
      "Cole, R. ___ Access. (2025, APA with punctuation)",
      "(2025).",
      "После скобок годового элемента точка."
    ],
    [
      "Регистр статьи",
      "(2025). Shared ___ today. (Offices, APA)",
      "offices",
      "Обычное существительное внутри заголовка строчное."
    ],
    [
      "После двоеточия",
      "(2025). Shared offices: ___ pilot. (a, APA)",
      "A",
      "Начало подзаголовка с прописной."
    ],
    [
      "Имя внутри заголовка",
      "(2025). Working in ___. (leeds)",
      "Leeds",
      "Собственное имя сохраняет регистр."
    ],
    [
      "Название издания",
      "Access. ___ of Work, 5(2), 1–9. (journal)",
      "Journal",
      "Название журнала начинается с прописной."
    ],
    [
      "Том и выпуск",
      "Journal of Work, ___ 8–12. (vol. 5, issue 2, APA with comma)",
      "5(2),",
      "Выпуск в скобках примыкает к тому."
    ],
    [
      "Диапазон страниц статьи",
      "Journal of Work, 5(2), ___. (10 to 16, APA en dash)",
      "10–16|10-16",
      "Здесь нет pp. перед страницами."
    ],
    [
      "Номер вместо страниц",
      "Journal of Work, 5(2), ___. (article e37, APA)",
      "Article e37",
      "Метка Article перед номером статьи."
    ],
    [
      "Конец ссылки DOI",
      "Final element — ___ (use full DOI URL for 10.0000/demo, APA)",
      "https://doi.org/10.0000/demo",
      "После URL DOI точку не добавляем. Адрес учебный."
    ]
  ],
  "task": "Соберите учебную запись без DOI. Автор Nia Bell, 2024 год, статья Shared Offices: A Pilot, журнал Journal of Work, том 6, выпуск 2, страницы 10–18. Курсив в поле не требуется.",
  "model": "Bell, N. (2024). Shared offices: A pilot. Journal of Work, 6(2), 10–18."
},
{
  "title": "Как пробел меняет область отрицания",
  "theory": "Форма nobody обозначает отсутствие людей, а no body может отрицать наличие какого-либо органа или учреждения. Та же граница видна у everyday и every day. Для проверки поставьте между частями уточняющее слово или замените сочетание известным эквивалентом. Выбор из одного и двух слов часто связан с функцией в предложении. Варианты с региональными различиями помечены отдельно.",
  "contrast": "В Not everyone agreed достаточно одного несогласного. В No one agreed отсутствуют согласившиеся. В одном случае отрицаем единогласие, во втором исключаем согласие даже одного участника.",
  "items": [
    [
      "Отсутствие людей",
      "___ objected. (no + body, no person)",
      "Nobody",
      "Отрицательное местоимение слитное."
    ],
    [
      "Отсутствие органа",
      "___ had sole authority. (no + body, institution)",
      "No body",
      "Body означает организацию."
    ],
    [
      "Составное no one",
      "___ dissented. (no + one, open spelling)",
      "No one",
      "Используем вариант без дефиса."
    ],
    [
      "Частичное отрицание",
      "___ signed. (not + everyone)",
      "Not everyone",
      "Not отдельным словом перед квантором."
    ],
    [
      "Любой человек",
      "___ can apply. (any + one, any person)",
      "Anyone",
      "Неопределённое местоимение слитное."
    ],
    [
      "Один из вариантов",
      "Choose ___ of the three. (any + one)",
      "any one",
      "One относится к отдельному элементу."
    ],
    [
      "Каждый участник",
      "___ voted. (every + one, all present)",
      "Everyone",
      "Все участники как группа лиц."
    ],
    [
      "Каждый элемент",
      "We checked ___ of the claims. (every + one)",
      "every one",
      "Перед of сохраняются два слова."
    ],
    [
      "Привычный признак",
      "It is an ___ problem. (every + day)",
      "everyday",
      "Определение перед problem слитное."
    ],
    [
      "Частота действия",
      "We check ___ during the trial. (every + day)",
      "every day",
      "Обстоятельство времени раздельное."
    ],
    [
      "Полная степень",
      "The effect vanished ___. (all + together, completely)",
      "altogether",
      "Наречие «полностью» пишется altogether."
    ],
    [
      "Совместное действие",
      "We voted ___ in one room. (all + together, as a group)",
      "all together",
      "Все вместе — два слова."
    ]
  ],
  "task": "Из десяти участников девять согласились. Исправьте фразу Nobody agreed и покажите двумя разными способами, что единогласия не было. Соблюдайте границы слов.",
  "model": "Not everyone agreed. Nine participants supported the motion. There was no unanimous decision."
},
{
  "title": "Британская и американская редакции",
  "theory": "Региональная последовательность требует словаря проекта. Для британской версии здесь выбираем colour, centre, organise и programme для курса. В американской — color, center, organize и program. Британская орфография допускает также -ize в ряде глаголов. Не заменяйте механически все s на z. Названия учреждений, прямые цитаты и оригинальные заголовки остаются в исходном написании.",
  "contrast": "В британской версии We practise the skill in practice глагол practise отличается от существительного practice. В американской обе части речи пишутся practice. Слово advice сохраняет c как существительное в обеих редакциях.",
  "items": [
    [
      "Британское -our",
      "Choose a ___. (color, UK)",
      "colour",
      "В британской форме перед r есть u."
    ],
    [
      "Американское -or",
      "Check the ___. (behaviour, US)",
      "behavior",
      "В принятом американском написании u нет."
    ],
    [
      "Британское -re",
      "Call the ___. (center, UK)",
      "centre",
      "В конце re."
    ],
    [
      "Американское -er",
      "Visit the ___. (theatre, usual US generic)",
      "theater|theatre",
      "Обычное написание theater, вариант theatre встречается."
    ],
    [
      "Редакционное -ise",
      "We ___ training. (organize, UK house style)",
      "organise",
      "Выбран британский вариант с s."
    ],
    [
      "Британское -yse",
      "We ___ patterns. (analyze, standard UK)",
      "analyse",
      "В analyse окончание yse."
    ],
    [
      "Курс в Британии",
      "Join the ___. (program, UK course)",
      "programme",
      "У учебной программы двойная m и e."
    ],
    [
      "Компьютерный код в Британии",
      "Run this ___. (programme, UK software)",
      "program",
      "Для программного кода обычно program."
    ],
    [
      "Глагол в британской норме",
      "We ___ daily. (practice, UK verb)",
      "practise",
      "У глагола в конце se."
    ],
    [
      "Существительное в британской норме",
      "We need a ___. (license, UK noun)",
      "licence",
      "В существительном британской нормы ce."
    ],
    [
      "Американское -ense",
      "We asked for a ___. (licence, US noun)",
      "license",
      "Американское существительное с s."
    ],
    [
      "Исходная форма имени",
      "Meet us at ___. (official name Harbour Centre, US text)",
      "Harbour Centre",
      "Собственное имя сохраняет обе исходные формы."
    ]
  ],
  "task": "Дайте две версии анонса курса, британскую и американскую. Используйте слова со значениями «центр», «организует», «программа» и сохраните собственное имя Harbor Hall.",
  "model": "UK — The centre organises a programme at Harbor Hall. US — The center organizes a program at Harbor Hall."
},
{
  "title": "Оформление литературного диалога",
  "theory": "В этой главе используем британский издательский вариант с одиночными внешними кавычками и двойными внутри реплики. Знаки, принадлежащие словам героя, остаются внутри. В аналитическом тексте после короткой цитаты из одного слова точка предложения может оказаться снаружи. В несобственно-прямой речи кавычек часто нет. Их появление способно превратить догадку читателя в явно выделенный голос.",
  "contrast": "В ‘It’s late,’ she thought мысль оформлена как самостоятельная цитата. В It was late. Why had he stayed? граница между рассказчиком и героиней остаётся открытой. Редакторская правка здесь влияет на интерпретацию.",
  "items": [
    [
      "Начало внешней цитаты",
      "She said, ___ am ready.’ (I with opening ‘)",
      "‘I|'I",
      "Внешняя кавычка одиночная."
    ],
    [
      "Завершение прямого ответа",
      "He replied, ‘I ___ (agree, period and closing ’)",
      "agree.’|agree.'",
      "Точка завершает реплику внутри кавычек."
    ],
    [
      "Вложенная цитата",
      "‘He said ___ twice,’ she whispered. (never, use “ ”)",
      "“never”|\"never\"",
      "Внутренние кавычки двойные."
    ],
    [
      "Апостроф внутри реплики",
      "‘___ late,’ she said. (shorten It is)",
      "It's",
      "Внутренний апостроф заменяет букву."
    ],
    [
      "Авторская рамка после восклицания",
      "‘Stop!’ ___ cried. (She)",
      "she",
      "Глагол речи продолжает предложение."
    ],
    [
      "Авторское действие после восклицания",
      "‘Stop!’ ___ waved both arms. (she)",
      "She",
      "Действие образует новое предложение."
    ],
    [
      "Первая часть разрыва",
      "‘If you ___’ he said, ‘I’ll go.’ (insist)",
      "insist,",
      "Перед словами автора нужна запятая."
    ],
    [
      "Вторая часть разрыва",
      "‘I can,’ she said, ‘___ here.’ (Wait)",
      "wait",
      "После рамки продолжается прежняя конструкция."
    ],
    [
      "Цитируемое слово в анализе",
      "She repeats the word ___ (late, single quotes, British logical full stop)",
      "‘late’.|'late'.",
      "Точка принадлежит анализу."
    ],
    [
      "Вопрос героя",
      "‘Why ___’ he asked. (now)",
      "now?",
      "Вопросительный знак принадлежит реплике."
    ],
    [
      "Вопрос исследователя",
      "Why repeat the word ___ (late, single quotes, end question)",
      "‘late’?|'late'?",
      "Вопрос задан за пределами цитаты."
    ],
    [
      "Невыделенная мысль",
      "She looked up. ___ had he stayed? (why, free indirect style, no quotes)",
      "Why",
      "Сохраняем вопрос без границы прямой речи."
    ]
  ],
  "task": "Запишите мысль What a waste! как прямую внутреннюю реплику. Затем передайте её через третье лицо и оставьте эмоциональную оценку без кавычек.",
  "model": "‘What a waste!’ she thought. She had waited all day. What a waste of a perfectly good afternoon!"
},
{
  "title": "Междисциплинарная лексика без опечаток",
  "theory": "В многосложных научных словах безударная гласная бывает почти неразличима. Восстанавливайте её по семейству слов и привычной морфеме. В analysis и analyses замена одной буквы меняет число. В hypothesis и hypothetical меняются и основа, и часть речи. В научном отчёте тематический словарь помогает согласовать написание термина с тем, на сколько наблюдений или выводов он указывает.",
  "contrast": "Criterion — одно основание оценки, criteria — несколько. Сравните One criterion was cost и Two criteria were cost and access. У письма есть дополнительная проверка — глагол указывает на число.",
  "items": [
    [
      "Число у analysis",
      "Three ___ support the claim. (analysis)",
      "analyses",
      "Вместо is у множественного es."
    ],
    [
      "Число у hypothesis",
      "We tested two ___. (hypothesis)",
      "hypotheses",
      "Окончание sis меняется на ses."
    ],
    [
      "Единственное у criteria",
      "Use one ___. (criteria)",
      "criterion",
      "Возвращается греческое окончание on."
    ],
    [
      "Множественное у phenomenon",
      "These ___ overlap. (phenomenon)",
      "phenomena",
      "Вместо on пишем a."
    ],
    [
      "Число у thesis",
      "The two ___ conflict. (thesis)",
      "theses",
      "Пишем theses с e во втором слоге."
    ],
    [
      "Научное значение axis",
      "Both ___ are labelled. (axis)",
      "axes",
      "Множественное от axis — axes."
    ],
    [
      "Число у basis",
      "The estimates have different ___. (basis)",
      "bases",
      "В bases перед s буква e."
    ],
    [
      "Индекс в математике",
      "Compare the two ___. (index, plural in -ices)",
      "indices",
      "В выбранной форме ex меняется на ices."
    ],
    [
      "Математические матрицы",
      "Multiply the ___. (matrix, plural in -ices)",
      "matrices",
      "Конечное ix заменяется на ices."
    ],
    [
      "Приложения к статье",
      "Read the ___. (appendix, plural in -ices)",
      "appendices",
      "Выбран вариант appendices."
    ],
    [
      "Научный синтез",
      "Both ___ cover the same field. (synthesis)",
      "syntheses",
      "Во втором окончании пишем es."
    ],
    [
      "Научный корпус",
      "We searched three ___. (corpus, Latin plural)",
      "corpora",
      "Вместо конечного is пишем es."
    ]
  ],
  "task": "Сопоставьте две гипотезы и один критерий. Назовите два независимых анализа и обозначьте, что результаты пока предварительные.",
  "model": "We compared two hypotheses against one criterion. Both analyses produced preliminary results."
},
{
  "title": "Пауза, обрыв и личные границы",
  "theory": "В диалоге многоточие может показывать затухание голоса или незавершённую мысль. Резкий обрыв в этой редакции обозначаем длинным тире вплотную к последнему слову. Когда цитату сокращает редактор, используем отдельную метку в квадратных скобках. Это три разные ситуации. Прежде чем расставлять знаки, определите, кому принадлежит пауза. При пересказе не добавляйте мотивы, которых говорящий не называл.",
  "contrast": "В I thought you might… говорящий сам оставляет мысль открытой. В I thought you might— запись обозначает внезапный обрыв. Ни один знак сам по себе не доказывает обиду или нежелание говорить.",
  "items": [
    [
      "Затухание мысли",
      "I was going to ___ (ask + …)",
      "ask…|ask...",
      "Многоточие показывает незавершённость."
    ],
    [
      "Резкий обрыв на глаголе",
      "I didn’t ___ (mean + —)",
      "mean—",
      "В выбранной записи длинное тире примыкает."
    ],
    [
      "Обрыв внутри слова",
      "I was ___ (cut absolutely after absolu with —)",
      "absolu—",
      "Сохраняем слышимую часть слова и обрыв."
    ],
    [
      "Редакторское сокращение",
      "The transcript reads “I asked ___ for help.” (Mia + omission in square brackets using … + twice)",
      "Mia […] twice|Mia [...] twice",
      "Квадратные скобки отмечают редакторское изъятие."
    ],
    [
      "Пауза перед уточнением",
      "___ I can listen. (Well and Jo, set off with commas)",
      "Well, Jo,",
      "Вводное well и обращение разделены."
    ],
    [
      "Короткий ответ с обращением",
      "No, ___ Sam. (thanks)",
      "thanks,",
      "После thanks запятая перед именем."
    ],
    [
      "Самопоправка",
      "I can come ___ I mean, next week. (tomorrow + —)",
      "tomorrow—",
      "Тире показывает прерывание первой мысли."
    ],
    [
      "Уточняющий хвост",
      "You can ___ can’t you? (leave)",
      "leave,",
      "Перед коротким встречным вопросом запятая."
    ],
    [
      "Вежливый прямой вопрос",
      "Could you give me a ___ (minute + punctuation)",
      "minute?",
      "Форма вопроса сохраняет знак."
    ],
    [
      "Встроенная просьба",
      "I wanted to know if you could ___ (stay, end a statement)",
      "stay.",
      "Утверждение заканчивается точкой."
    ],
    [
      "Обособленное please",
      "Could you ___ please? (wait)",
      "wait,",
      "В принятом стиле конечное please отделено."
    ],
    [
      "Смена говорящего и регистр",
      "“I can wait.” “___ you sure?” (are)",
      "Are",
      "Новая самостоятельная реплика начинается с прописной."
    ]
  ],
  "task": "Запишите две реплики. В первой человек начинает и не заканчивает просьбу. Во второй он сам поясняет, какая помощь ему нужна, и оставляет возможность отказаться.",
  "model": "I was wondering if you could… Let me try again. Would you pick up my bag? It’s fine if you can’t."
},
{
  "title": "Вычитка сложного абзаца",
  "theory": "Вычитайте текст в три прохода. Сначала найдите самостоятельные предложения и устраните места, где они склеены одной запятой. Затем проверьте парные знаки у вставок и устройство перечней. Наконец уберите случайные запятые между подлежащим и сказуемым, глаголом и дополнением. В примерах принят серийный разделитель перед последним and. Для групп с внутренними запятыми используем точку с запятой.",
  "contrast": "В We interviewed Sam, a lawyer, and Jo, an editor приложения читаются с трудом. Разверните список — We interviewed two people: Sam, a lawyer, and Jo, an editor. Если таких групп три и более, более сильный разделитель заметнее.",
  "items": [
    [
      "Склейка самостоятельных частей",
      "Demand ___ costs fell. (rose, separate with semicolon)",
      "rose;",
      "Одна запятая не соединяет эти предложения."
    ],
    [
      "Новая мысль с заглавной",
      "The test ended. ___ left. (everyone)",
      "Everyone",
      "После точки начинается предложение."
    ],
    [
      "Ввод к сложному списку",
      "We visited three ___ Bath, UK; Rome, Italy; and Paris, France. (cities, use colon)",
      "cities:",
      "Список раскрывает законченную часть."
    ],
    [
      "Первая группа с запятой",
      "We visited Bath, ___ Rome, Italy; and Paris, France. (UK, separate groups)",
      "UK;",
      "Внутри группы уже стоит запятая."
    ],
    [
      "Последняя группа списка",
      "We heard Ray, the host; Lee, the ___ and Jo, the chair. (dean, separate groups with semicolon)",
      "dean;",
      "Разделитель относится к группам целиком."
    ],
    [
      "Серийная запятая",
      "Check names, ___ and dates. (titles, serial comma)",
      "titles,",
      "В принятом стиле знак стоит перед and."
    ],
    [
      "Одна пара объектов",
      "Check names ___ dates. (and, no comma)",
      "and",
      "Для двух простых объектов достаточно союза."
    ],
    [
      "Парные скобки",
      "The results (see ___ remain provisional. (Table 2, close parentheses)",
      "Table 2)",
      "Ставим закрывающую скобку после номера."
    ],
    [
      "Запятая за скобкой",
      "If approved (see ___ the plan will proceed. (note 2, close aside)",
      "note 2),",
      "После скобки завершается начальное условие."
    ],
    [
      "Длинное подлежащее",
      "The cost of revising all three ___ remains high. (reports)",
      "reports",
      "Подлежащее перед remains без запятой."
    ],
    [
      "Запятая перед прямым дополнением",
      "We ___ the initial proposal. (revised)",
      "revised",
      "Глагол непосредственно управляет дополнением."
    ],
    [
      "Два равноценных признака",
      "It was a ___ thoughtful reply. (clear, coordinate adjectives)",
      "clear,",
      "Можно вставить and между признаками."
    ]
  ],
  "task": "Преобразуйте длинную запись в предложение с вводом и перечнем. Участники — Jo из Бата, Kim из Йорка и Lee из Лидса. Внутри каждой группы нужна запятая.",
  "model": "Three people attended: Jo, from Bath; Kim, from York; and Lee, from Leeds."
},
{
  "title": "Слово, которое меняет ответ оппоненту",
  "theory": "При защите позиции особенно опасны правильно написанные слова, выбранные по сходству с другим словом. Текстовый редактор может пропустить principal вместо principle. Определите, что именно утверждает автор, замените спорное слово простым синонимом и проверьте типичное окружение. В академическом ответе отдельно различайте вывод исследователя и намёк собеседника. Голос источника влияет на выбор глагола.",
  "contrast": "В The evidence implies a gap подлежащее указывает на возможный вывод. В We infer a gap исследователи делают вывод. Ошибка в выборе imply или infer переносит действие от данных к человеку или обратно.",
  "items": [
    [
      "Главный результат",
      "Our ___ finding concerns access. (principal / principle)",
      "principal",
      "Прилагательное со значением «главный»."
    ],
    [
      "Руководящий принцип",
      "We follow one ___. (principal / principle)",
      "principle",
      "Правило или принцип обозначает principle."
    ],
    [
      "Вывод читателя",
      "What can we ___ from this? (infer / imply)",
      "infer",
      "Исследователь делает вывод."
    ],
    [
      "Подразумеваемое следствие",
      "The claim does not ___ consent. (infer / imply)",
      "imply",
      "Высказывание может подразумевать согласие."
    ],
    [
      "Дополнение к методу",
      "Interviews ___ the survey. (complement / compliment)",
      "complement",
      "Здесь «дополняют»."
    ],
    [
      "Похвала рецензента",
      "I appreciate the ___. (compliment / complement, praise)",
      "compliment",
      "Похвала пишется через i."
    ],
    [
      "Цитирование",
      "Please ___ the source. (site / cite)",
      "cite",
      "Глагол ссылаться начинается с c."
    ],
    [
      "Место исследования",
      "We visited the research ___. (cite / site)",
      "site",
      "Место обозначает site."
    ],
    [
      "Осмотрительность",
      "We must be ___ about identities. (discreet / discrete, tactful)",
      "discreet",
      "Две соседние e в значении «тактичный»."
    ],
    [
      "Раздельные наблюдения",
      "We recorded three ___ events. (discreet / discrete, distinct)",
      "discrete",
      "У discrete две e разделены t."
    ],
    [
      "Предшествующий раздел",
      "See the ___ section. (preceding / proceeding, earlier)",
      "preceding",
      "Предшествовать — precede."
    ],
    [
      "Назвать прямо",
      "We need an ___ definition. (implicit / explicit, stated directly)",
      "explicit",
      "Прямое указание обозначает explicit."
    ]
  ],
  "task": "Отделите главный результат от общего принципа. Затем объясните, что именно вы выводите из данных и чего эти данные не подразумевают. Используйте principal, principle, infer и imply.",
  "model": "Our principal finding concerns access. Equal access is a guiding principle. We infer that fewer people faced delays. The figures do not imply that all barriers disappeared."
},
{
  "title": "Финальная издательская вычитка",
  "theory": "Перед отправкой статьи составьте короткую памятку о принятом оформлении. Для этой рукописи выбраны британский вариант с -ise, строчные слова в заголовках после первого, кроме собственных имён, номера разделов без конечной точки и метки Figure и Table с прописной перед номером. Не меняйте цитаты ради последовательности редакции. Проверьте каждую отсылку в обе стороны и сопоставьте ответы рецензенту с новой версией.",
  "contrast": "В We revised section 3 слово section относится к внутренней ссылке. В 3 Results заголовок сохраняет прописную в первом слове. Разное оформление оправдано разной функцией. В списке изменений назовите конкретное место каждой правки.",
  "items": [
    [
      "Регистр заголовка раздела",
      "Heading — ___. (Research Design, sentence case)",
      "Research design",
      "Обычное второе слово со строчной."
    ],
    [
      "Имя в заголовке",
      "Heading — ___. (results from york, sentence case)",
      "Results from York",
      "Сохраняем собственное имя."
    ],
    [
      "Номер без точки",
      "Section heading — ___. (4 and Discussion, house style)",
      "4 Discussion",
      "Между номером и заголовком пробел."
    ],
    [
      "Внутренняя отсылка",
      "See ___ for details. (Section 2, lower-case label)",
      "section 2",
      "Стиль рукописи задаёт строчную."
    ],
    [
      "Нумерованное приложение",
      "See ___. (appendix a, capitalise label)",
      "Appendix A",
      "Воспроизводим обозначение целиком."
    ],
    [
      "Диапазон рисунков",
      "See ___ for trends. (figure 2 to 4, plural label and en dash)",
      "Figures 2–4|Figures 2-4",
      "Согласуем метку с диапазоном."
    ],
    [
      "Номер таблицы приложения",
      "We revised ___. (table a2, formal label)",
      "Table A2",
      "Буква примыкает к номеру."
    ],
    [
      "Унификация -ise",
      "We ___ the findings. (summarized, UK house style)",
      "summarised",
      "В этом тексте выбран суффикс ise."
    ],
    [
      "Граница прямой цитаты",
      "The source says “___ change”. (behavioral, exact quote)",
      "behavioral",
      "Американское написание сохраняется внутри цитаты."
    ],
    [
      "Британское удвоение при вычитке",
      "We ___ the graph. (relabel, past, usual UK)",
      "relabelled",
      "Конечная l перед ed удвоена."
    ],
    [
      "Обозначение рецензента",
      "Reply to ___. (reviewer 2, capitalise label)",
      "Reviewer 2",
      "Сохраняем номер и регистр метки."
    ],
    [
      "Двойная проверка рукописи",
      "We ___ all references. (cross + checked, use a hyphen)",
      "cross-checked",
      "В редакционной форме cross-check сохраняется дефис."
    ]
  ],
  "task": "Напишите ответ рецензенту о внесённых правках. Сошлитесь на раздел 3, рисунок 2 и приложение A. Сохраните дословную американскую фразу “behavioral change” внутри британского текста.",
  "model": "We have revised section 3 and relabelled Figure 2. Appendix A now explains how we analysed behaviour. The quoted phrase “behavioral change” remains unchanged."
}
];
