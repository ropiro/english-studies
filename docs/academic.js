// Original teaching cases. Every data set, quoted speaker and named study in the exercises is fictional.
// A star in the editable source marks the correct option. The learner sees both options without the star.
const academic = (() => {
  function chapter(source) {
    const [title, theory, contrast, task, model, ...rows] = source.trim().split('\n');
    const items = rows.map(row => {
      const [name, prompt, why] = row.split('@');
      const choices = prompt.match(/\[([^\]]+)\]/)[1].split('/');
      const key = choices.find(c => c.startsWith('*')).slice(1);
      return [name, prompt.replace(/\[([^\]]+)\]/, '[' + choices.join(' / ').replace('*','') + ']'), key, why];
    });
    return { title, theory, contrast, task, model, items };
  }
  return [
// B1
chapter(`
Кто говорит и за что отвечает
Начните чтение отчёта с трёх вопросов. Кто собрал материал? Кто его истолковал? Кто выбирает, что делать дальше? В английском предложении ответы часто подсказаны глаголом. Lee is the editor называет роль, Lee checked the dates описывает действие. Ни одна из фраз сама по себе не даёт Ли права принять решение. В заметке сохраните имя рядом с действием, даже если в оригинале оно встречается один раз.
The team reports a delay передаёт сообщение. The team caused a delay возлагает ответственность за событие. Замена одного глагола меняет основание для обвинения.
Вводные из архивного каталога. “Rae interviews tenants. Kim writes the report. The board decides on repairs.” Представьте проект на семинаре в трёх фразах. Сохраните границу между сбором данных и решением.
Rae talks to tenants about their homes. Kim writes up the findings. The board decides what to repair.
Профессия и функция@Dan edits our paper. He is its ___ [*editor/publisher].@Edits обозначает редакторскую работу.
Авторское имя@The byline reads “By Li”. Li ___ [*wrote/funded] the piece.@Byline указывает автора.
Организация автора@“Jo Bell, Lake College” gives Bell’s ___ [opinion/*affiliation].@После имени названо учреждение.
Финансирование@A grant paid for the survey. The grant provided ___ [*funding/answers].@Грант покрывает расходы.
Участник интервью@We interviewed drivers. The drivers were our ___ [researchers/*participants].@Они отвечали на вопросы.
Запись показаний@Mia recorded the answers. She ___ [approved/*collected] the data.@Запись относится к сбору.
Вывод исследователя@“We think cost matters” expresses the team’s ___ [job title/*view].@Think вводит мнение.
Предел подписи@Only Jay can sign. Mo checks every page. The signatory is ___ [*Jay/Mo].@Только Jay вправе подписать.
Чужая оценка@“According to Max, the room is noisy.” The judgement is ___ [*Max’s/ours].@According to называет источник.
Получатель доклада@We present our results to staff. Staff are the ___ [authors/*audience].@To указывает адресата.
Работа с рецензентом@Ana reads the draft and suggests changes. She ___ [*reviews/publishes] it.@Комментарии ещё не публикация.
Институциональный голос@“In my own view” introduces a ___ [departmental/*personal] position.@Автор говорит от себя.
`),
chapter(`
Уточняющий вопрос к источнику
Вопрос помогает проверить, одинаково ли вы с автором понимаете слово. Увидев “Access is limited”, не угадывайте, о ком речь. Сначала найдите недостающую часть сообщения. Если неизвестен круг людей, начните с Who. Если непонятен способ доступа, нужен How. Для проверки конкретной догадки задайте закрытый вопрос с is или does. Сохраните ключевое слово источника, чтобы собеседник видел, где возникла трудность.
Who can attend? оставляет список участников открытым. Can visitors attend? проверяет только один случай. Выберите второй вариант, если ответ нужен конкретному гостю.
Прочитайте объявление “The archive opens next week. Some files are restricted.” Вы приезжаете из другого университета. Уточните дату, доступ для гостей и список закрытых материалов.
What day does the archive open? Can visiting students use it? Which files are restricted?
Действующее лицо@We know when approval is due. We need a name. ___ approves access? [*Who/When]@Нужно установить лицо.
Идентификация версии@There are two drafts. ___ draft did you read? [*Which/Whose]@Выбор из двух версий.
Определение термина@“Regular users” is unclear. What ___ as regular use? [*counts/costs]@Count as задаёт критерий.
Временная граница@The survey closes in May. ___ is the last day? [*What/Who]@Требуется конкретная дата.
Метод подсчёта@I know the total. ___ did you calculate it? [Where/*How]@How запрашивает способ.
Объём материала@We need a number. ___ reports did you read? [How long/*How many]@Reports можно пересчитать.
Уточнение исключения@“Staff only.” Does this ___ visiting staff? [invite/*include]@Проверяем состав категории.
Хранение документа@I want to find the original. ___ is it kept? [Why/*Where]@Нужно место хранения.
Косвенный запрос@Could you tell me when ___? [does it open/*it opens]@Внутри вопроса прямой порядок.
Проверка отрицания@“No booking needed.” Do I ___ to book? [*have/like]@Have to проверяет обязанность.
Нейтральное начало@We do not know if fees rose. ___ fees rise? [Why did/*Did]@Why did уже предполагает рост.
Сверка смысла@“So you mean next Monday?” asks for ___ [*confirmation/payment].@Переформулировка проверяет понимание.
`),
chapter(`
Наблюдение и временный сдвиг
Прежде чем сообщать об изменении, установите обычный порядок. Our library opens at nine описывает расписание. This week it is opening at ten ограничивает сдвиг во времени. Это различие помогает писать дневник наблюдений. В каждой записи укажите место, период и то, что вы действительно видели. Наблюдения за одно утро в читальном зале вряд ли позволяют судить обо всех рабочих днях.
The hall is empty today сообщает о состоянии. People avoid the hall добавляет повторяемость и мотив. Для второго утверждения понадобится другой материал.
Заметка наблюдателя. “Usually 12 desks in use by 9. Monday at 9 — 3 desks in use. Road closed this week.” Опишите обычную картину и исключение, оставив причину открытой.
Usually twelve desks are in use by nine. On Monday only three were in use at that time. The road is closed this week. We do not know if this explains the difference.
Обычное расписание@Every term the studio ___ at six. [*closes/is closing]@Описан устойчивый порядок.
Пробный режим наблюдений@For this week only, the team ___ a new system. [*is testing/always tests]@Проба ограничена неделей.
Место наблюдения@“At the west gate” tells us ___ to look. [*where/when]@Указана точка наблюдения.
Момент замера@“At noon” specifies ___ [*a time point/a whole day].@Один замер не покрывает день.
Повторяемость@“Twice a week” gives the ___ of visits. [length/*frequency]@Известно число визитов за период.
Исходная картина@We compare today with a typical week. That week is our ___ [forecast/*baseline].@С ней сравнивают перемену.
Наблюдаемое поведение@I saw Kim ___ [lose interest/*leave].@Уход виден, мотив требует уточнения.
Описание помещения@There were no readers at ten. The room was ___ [*empty/unpopular].@Пустой зал не раскрывает предпочтения.
Изменение графика@Doors now open at ten instead of nine. They open ___ [*later/earlier].@Десять позже девяти.
Пропущенный день@We did not visit on Friday. Friday’s count is ___ [zero/*unknown].@Отсутствие наблюдения не даёт ноль.
Разовый сбой@The lift broke once. We recorded ___ [a pattern/*an incident].@Повторяемость ещё не установлена.
Сопоставимое время@To match an 09.00 observation, repeat the count at ___ [noon/*nine a.m.].@Сравниваем утренние периоды.
`),
chapter(`
От события к отчёту о ходе работы
Краткая сводка отвечает на три вопроса. Что произошло в известный момент? Что у нас есть к настоящему времени? Какого ответа пока нет? Для первого подойдёт We sent the form on Monday, для второго We have received a reply. Если результат ещё ожидается, добавьте yet к отрицанию. Дата и статус помогают читателю решить, стоит ли продолжать работу или сначала запросить недостающие данные.
We haven’t heard back yet оставляет ответ возможным. They rejected our request уже сообщает о решении. Молчания для этого вывода недостаточно.
Журнал проекта. “Tuesday — six requests sent. Today — four replies, three approvals. One reply asks for details.” Напишите сводку и посчитайте, от скольких адресатов ещё нет ответа.
We sent six requests on Tuesday. Four people have replied. Three have agreed and one has asked for details. Two people have not replied yet.
Закрытая дата@We ___ the form last Friday. [*sent/have sent]@Назван завершённый период.
Промежуточный итог@So far we ___ two files. [will receive/*have received]@So far задаёт итог к настоящему.
Ожидаемое событие@We are waiting. They haven’t replied ___ [already/*yet].@Yet сохраняет ожидание.
Подтверждение доставки@“Delivered” confirms that the email ___ [*arrived/was approved].@Доставка не означает одобрение.
Принятие к рассмотрению@“Under review” means the decision is ___ [*pending/final].@Рассмотрение продолжается.
Отозванная заявка@We withdrew our request. We ___ it. [renewed/*took back]@Инициатива отзыва наша.
Повторная отправка@We sent the corrected form again. We ___ it. [deleted/*resubmitted]@Re- обозначает повтор.
Состоявшийся этап@All interviews are over. The interview stage is ___ [*complete/planned].@Завершены все интервью.
Остаток работы@Seven of ten files arrived. ___ are missing. [*Three/Seven]@Из десяти вычитаем семь.
Порядок событий@We checked the file after it arrived. ___ came first. [Checking/*Delivery]@After ставит проверку позже.
Источник статуса@The portal says “Open”. According to ___, the case is open. [*the portal/the judge]@Ссылаемся на доступный источник.
Основание следующего шага@We lack a date. Our next step is to ___ one. [confirm receipt of/*request]@Нечего подтверждать до получения.
`),
chapter(`
Как собрать абзац из связанных фраз
В начале абзаца сообщите, что именно вы хотите показать. Затем введите факт и объясните его значение. Читателю легче удержать связь, если вы начинаете следующее предложение с уже знакомого предмета. Сначала a survey, потом the survey, затем this result с конкретным существительным. Перед it проверьте, есть ли только один возможный предмет ссылки. При двух версиях документа назовите нужную по дате.
This matters заставляет читателя искать предмет оценки. This difference matters указывает, что вы будете объяснять расхождение. Иногда одно повторённое слово экономит целую фразу.
Свяжите заметки в абзац для коллеги. “A timetable. Two versions. The May version lists a new room. The old one is still online.” Объясните риск и предложите действие.
There are two versions of the timetable. The May version gives a new room, but the old version is still online. This difference may confuse visitors. We should label the old version clearly.
Первое упоминание@We found ___ report in the attic. No one knew about it. [that same/*a]@Документ вводится впервые.
Возврат к знакомому отчёту@We found a report. ___ report had no date. [*The/Another]@Продолжаем о том же документе.
Выбор экземпляра@Only the July file has prices. For prices, open the ___ file. [June/*July]@Дата снимает неоднозначность.
Замена множественного числа@I found two maps. ___ show the same road. [*They/It]@Местоимение относится к двум картам.
Указание на различие@One list has six names, the other eight. This ___ matters. [agreement/*difference]@Обобщаем расхождение.
Связь с тезисом@To show that opening hours vary, give two different ___ [*schedules/fees].@Нужны сведения о времени.
Иллюстрация@Several rooms are cold. ___, Room 6 is only 14°C. [Instead/*For example]@Приведён частный случай.
Добавление сведений@The draft lacks dates. It ___ lacks names. [*also/rather than]@Обнаружен ещё один недостаток.
Противопоставление версий@The first map is clear, ___ the second is hard to read. [*but/so]@Оценки противоположны.
Ясный адресат@Both editors are called Lee. To identify one, add a distinct ___ [shared surname/*email address].@Общая фамилия не различает людей.
Переход к значению@“This matters because…” introduces ___ [*an explanation/a title].@Дальше ожидается обоснование.
Финальная мера@Two links are broken. We suggest ___ them. [counting on/*repairing]@Предложение отвечает на проблему.
`),
chapter(`
Как передать опыт участника интервью
У интервью есть границы. Один человек говорит о себе, а автор отчёта выбирает слова для пересказа. Не превращайте I need some advice в a need for money. Слова some и a little оставляют количество приблизительным. В английском advice обычно не считают поштучно. Если важен один совет, пригодится a piece of advice. Для точного пересказа укажите говорящего, содержание просьбы и то, что осталось неясным.
Ruth says she feels alone сообщает о переживании. Ruth lives alone описывает состав домохозяйства. Из первой фразы вторая не следует.
Интервью “I have a few friends here. I’d like someone to read my letter. I don’t want them to write it for me.” Перескажите просьбу координатору. Сформулируйте один уточняющий вопрос.
The speaker has a few local friends and would like someone to read a letter. They want to write it themselves. Would comments on the wording help?
Неисчисляемый совет@She asks for ___ [*some advice/an advice].@Advice обычно неисчисляемо.
Передача единичной рекомендации@He offered one ___ [*piece of advice/advice].@Единицу задаёт piece.
Число собеседников@I met ___ new colleagues. [*a few/a little]@Colleagues можно пересчитать.
Ограниченный ресурс@She has almost no time. She has ___ time. [*little/plenty of]@Little подчёркивает нехватку.
Достаточная малость@“I have a little time” leaves ___ time available. [no/*some]@A little означает наличие времени.
Обобщение по одному интервью@One visitor asked for help. ___ asked for help. [*At least one visitor/Every visitor]@Установлен только один случай.
Способ помощи@“Please listen first.” The speaker requests ___ [*attention/advice].@Просьба сначала выслушать.
Сообщённое чувство@“I feel unsafe” describes a ___ [measured risk/*feeling].@Оценку риска не проводили.
Граница помощи в интервью@“I’d rather do it myself.” They prefer ___ [delegating/*working independently].@Myself указывает на самостоятельность.
Проверка интерпретации@“Have I understood you correctly?” invites ___ [agreement only/*correction].@Собеседник вправе поправить.
Слова и молчание@No answer was recorded. The person’s view is ___ [negative/*unknown].@Молчание не равно несогласию.
Граница пересказа@“I might call” expresses ___ [a promise/*a possibility].@Might оставляет решение открытым.
`),
chapter(`
Чтение правил допуска к исследованию
Прочитайте объявление как будущий участник. Отдельно отметьте, кто может подать заявку, что нужно сделать и чего делать нельзя. В правилах may часто обозначает разрешение. Must задаёт требование, а need not снимает обязанность. Проверьте, к кому относится каждое условие. Фраза Visitors must sign in не сообщает, как поступают сотрудники. Примеры этой главы относятся к вымышленным правилам семинара.
You may apply разрешает подать заявку. You have been admitted подтверждает зачисление. Между этими этапами может быть отбор.
Объявление “Guests may attend. All attendees must register. Recording is not allowed. Cameras are optional.” Напишите приглашённому коллеге, что необходимо, что по желанию и что запрещено.
Guests can join the seminar. Please register first. You can leave your camera off, but you must not record the session.
Круг участников@“Members only.” Non-members ___ enter. [*cannot/can]@Only сужает круг.
Обязательная регистрация@“Registration required.” Visitors ___ register. [might/*must]@Required исключает выбор.
Добровольный ответ@“Optional question.” You ___ answer. [*need not/must not]@Ответ оставлен на усмотрение.
Прямой запрет@“No photos.” You ___ take photographs. [need not/*must not]@Запрещено фотографировать.
Выбор формата@“Online or in person, your choice.” Both formats are ___ [*available/compulsory].@Допустим каждый вариант.
Порог включительно@“At least 18.” An 18-year-old ___ [is too young/*qualifies].@Граница 18 входит.
Строгий предел@“Under 30.” Someone aged 30 is ___ [eligible/*outside the age range].@Under не включает границу.
Доступ по приглашению@“By invitation only.” An invitation is ___ [irrelevant/*necessary].@Без неё доступа нет.
Передача права@“Tickets cannot be transferred.” Sharing your ticket is ___ [*prohibited/permitted].@Нельзя передавать билет.
Объявление о пределе вместимости@“Ten seats available.” A place is ___ for every applicant. [reserved/*not guaranteed]@Желающих может быть больше десяти.
Совет организатора@“We recommend arriving early.” This is ___ [*advice/a ban].@Recommend вводит рекомендацию.
Проверка условия@“Bring ID.” The notice ___ a passport specifically. [*does not require/requires]@Тип удостоверения не назван.
`),
chapter(`
Первый аргумент и разумное возражение
Тема называет предмет обсуждения, а тезис предлагает ответ, с которым можно спорить. Если тема — время консультаций, попробуйте We should keep one evening slot. Затем покажите факт и объясните, почему этот факт поддерживает предложение. Сообщите, кому решение может создать трудность. В коротком аргументе важна работа каждого предложения. Читатель должен иметь возможность оспорить связь между основанием и выводом.
Eight people came on Tuesday сообщает о посещении. We should open every Tuesday требует ещё одного шага. Нужно объяснить, чем именно этот день удобен и оправдана ли регулярность.
Данные учебного центра. “Evening session — 14 visitors. Morning session — 5. Evening staff cost more.” Предложите пробный график, приведите основание и учтите расходы.
We should try one evening session a week. Fourteen people came in the evening and only five in the morning. An evening slot may suit more people. It costs more, so we should check attendance and costs after a month.
Тема обсуждения@“Library hours” is a ___ [decision/*topic].@Словосочетание задаёт предмет.
Тезис-предложение@“We should open earlier” makes a ___ [*recommendation/measurement].@Should выражает предложение.
Явное основание@We stayed ___ the talk was useful. [*because/although]@Полезность даёт причину.
Следствие решения@We cut the fee, ___ guests paid less. [*so/because]@Меньшая оплата стала следствием.
Уступка@___ it costs more, we support the plan. [Because/*Although]@Цена выступает доводом против.
Факт для проверки спроса@To check demand, count ___ [*requests/windows].@Запросы связаны со спросом.
Пояснение основания@“This helps because…” connects a proposal to its ___ [*benefit/title].@Нужно раскрыть пользу.
Противоположная позиция@“I see one problem” introduces ___ [an endorsement/*an objection].@Собеседник называет затруднение.
Частичная уступка@“I agree on cost, but not on timing.” Agreement is ___ [complete/*partial].@Один вопрос остаётся спорным.
Граница рекомендации@“For one month only” limits the ___ [audience/*duration].@Указана продолжительность.
Критерий пересмотра@To see if queues shrink, compare waiting ___ [*times/rooms].@Нужен измеримый результат.
Осторожное решение@We have one day of data. A sensible next step is a ___ [permanent guarantee/*trial].@Малый объём оправдывает проверку.
`),
// B1+
chapter(`
Воспоминание и архивная запись
Историческая заметка строится на двух временных линиях. На одной происходят события, на другой появляются свидетельства о них. Дневник, написанный в тот же вечер, и интервью через двадцать лет сохраняют разные подробности. Для фона пригодится was working, для прежней привычки used to work, для точки перелома left. Укажите дату записи, если читатель может принять позднее воспоминание за непосредственное наблюдение.
In 1980 she wrote датирует запись. She later recalled 1980 датирует предмет воспоминания. Вторая фраза не указывает, когда состоялась беседа.
Дневник 1995 года “The hall is closed today.” Интервью 2020 года “We used to meet there every week in 1995.” Объясните, почему свидетельства могут быть совместимы.
In 2020 the speaker recalled weekly meetings in 1995. A diary entry from 1995 records one closure. A regular meeting could still have been cancelled or moved that day.
Дата события@A 2005 interview describes a fire in 1984. The fire dates to ___ [2005/*1984].@Отделяем событие от интервью.
Одновременная запись@An entry made that evening is ___ [decades later/*contemporaneous].@Запись сделана в день события.
Фон эпизода@When the lights went out, we ___ [*were still working/had finished].@Still подчёркивает продолжающийся фон.
Утраченная привычка@“We used to meet there” describes a past ___ [*routine/prediction].@Used to задаёт прежний порядок.
Переходный момент@“From that day on” signals a ___ [*turning point/footnote].@Оборот вводит новый период.
Свидетельство очевидца@“I saw the doors close” is a claim of ___ [hearsay/*direct observation].@Говорящий ссылается на зрение.
Переданное воспоминание@“My aunt told me” signals ___ knowledge. [*second-hand/first-hand]@Между событием и рассказчиком есть посредник.
Пробел в архиве@No letters survive. We ___ how often they wrote. [*cannot tell/know exactly]@Сохранность не равна частоте.
Архивный шифр@To retrieve box 7, file 4, record the ___ [circulation total/*reference code].@Шифр позволяет найти материал.
Лакуна в рукописи@A torn page leaves a word unreadable. Mark it ___ [verified/*illegible].@Не восстанавливаем без опоры.
Конфликт дат@Two accounts give different years. The date remains ___ [*disputed/settled].@Источники расходятся.
Сверка с расписанием@To test a claim about train times, consult a period ___ [memoir title/*timetable].@Подходит расписание нужной эпохи.
`),
chapter(`
План исследования и точка пересмотра
В предложении о будущем исследовании разделите цель, запланированную процедуру и ожидаемую пользу. We aim to find out вводит вопрос, we plan to interview — способ, а the findings may help — возможное применение. Для календаря выберите сроки, которые можно проверить. Укажите заранее, при каком условии придётся изменить метод. Тогда читатель понимает, какие действия остаются за командой даже при неудаче.
We will ask everyone обещает попытку связаться. Everyone will reply предсказывает поведение других людей. Авторы проекта контролируют только первое действие.
Заявка на мини-исследование “Evening classes. Ask 30 students by 10 May. Fewer than 15 replies → one reminder. Report due 17 May.” Добавьте вопрос и ответьте за выполнимые действия.
We aim to find out which evening classes students can attend. We will invite thirty students to reply by 10 May. If fewer than fifteen reply, we will send one reminder. We will report on 17 May.
Исследовательская цель@“We aim to identify barriers” names the ___ [*purpose/cost].@Aim вводит цель.
Планируемый способ@“We will use interviews” specifies the ___ [*method/answer].@Указана процедура.
Прогноз пользы@“This may help planners” describes a ___ [*possible benefit/guaranteed change].@Польза ещё не проверена.
Назначенная встреча@“We are meeting Jo on Friday” suggests an ___ [old habit/*arrangement].@Настоящее длительное передаёт договорённость.
Дата завершения этапа проекта@“By 10 May” allows submission ___ [only after 10 May/*on 10 May].@By включает указанную дату.
Длительность работы@“For two weeks” gives a ___ [*duration/deadline].@Длина периода без даты.
Пусковое условие@“Below ten replies” triggers action at ___ [*nine/ten].@Строго ниже десяти.
Резервный метод@“If the hall closes, we will meet online.” The fallback is ___ [in the hall/*online].@Ищем действие после условия.
Ответственное лицо@“Kim will send reminders.” The task belongs to ___ [*Kim/respondents].@Kim — субъект действия.
Промежуточный результат@A draft due before final review is a ___ [final verdict/*milestone].@Это промежуточный этап.
Ограничение ресурса@Only two hours are available. The limit concerns ___ [attendance/*time].@Ресурс измерен в часах.
Проект и результат@A proposal written before data collection describes ___ [observed effects/*intentions].@Сбор ещё не начался.
`),
chapter(`
Основание сравнения и единица цены
Два числа можно сопоставить, когда они отвечают на один вопрос. Сначала подпишите единицу и период. Если пакет включает несколько встреч, разделите общую цену на их количество. Затем проверьте, одинаковы ли продолжительность и состав услуги. В выводе после cheaper укажите, в каком смысле предложение дешевле. Одна и та же программа может стоить меньше за час и больше за весь курс.
A costs less than B сопоставляет суммы. A costs less per completed session сопоставляет затраты на фактически пройденную встречу. Пропуски меняют второй показатель.
Сравните “A — £90 for six 1-hour seminars. B — £80 for four 2-hour seminars.” Выберите по общей цене, затем по цене часа, отдельно назовите один неизвестный фактор качества.
B costs £80 in total, £10 less than A. B also costs less per hour, £10 compared with £15 for A. We have no information about the quality of feedback.
База расчёта@£60 for three equal sessions is £___ per session. [*20/30]@Делим 60 на 3.
Почасовой тариф@A two-hour class costs £18. One hour costs £___ [18/*9].@Цена относится к двум часам.
Годовой эквивалент@£5 per month for a year totals £___ [*60/50].@В году двенадцать платежей.
Доплата к цене@£45 plus a £5 fee comes to £___ [40/*50].@Доплата увеличивает сумму.
Включённый расход@“Materials included.” The listed price ___ materials. [excludes/*covers]@Included означает включение.
Цена пропуска@I paid £40 and attended twice. Each visit cost me £___ [*20/10].@Делим на фактические визиты.
Разница в деньгах@£52 is £___ more than £37. [*15/25]@Разница равна 52 минус 37.
Двукратное отношение@£24 is ___ as much as £12. [half/*twice]@Отношение равно двум.
Сопоставимые объекты@Compare our fee with ___ [*another college’s fee/another college].@Сравниваем два тарифа.
Одинаковая выгода@Both give six hours. They offer ___ teaching time. [unequal/*equal]@Общая длительность совпала.
Предел бюджета@With a £35 limit, £39 is ___ budget. [within/*over]@Предложение превышает предел.
Недоступная оценка@A price list alone cannot establish teaching ___ [*quality/cost].@О качестве данных нет.
`),
chapter(`
Полевой дневник и скрытая работа
Чтобы сравнить нагрузку, договоритесь о единице записи. Одна задача, один разговор и одна минута дают разные картины. Запишите, кто начал действие, сколько оно длилось и что считалось завершением. Планирование встречи и сама встреча могут попасть в разные категории. Для повторяющихся действий рядом с often укажите период или долю. Так другой читатель сможет проверить вашу формулировку.
Sam often helps не задаёт частоты и может подразумевать, что вся ответственность лежит на ком-то другом. Sam arranged four of six visits называет вклад с понятным знаменателем.
Дневник команды “Monday. Jo plans five calls in 30 minutes. Sam makes three calls in 45 minutes. Two calls pending.” Сопоставьте время и результат. Укажите, чья работа исчезнет при подсчёте только завершённых звонков.
Jo spent thirty minutes planning five calls. Sam spent forty-five minutes making three. Two calls remain. Counting only completed calls would hide Jo’s planning time.
Единица дневника@One row per call means each row represents a ___ [*call/person].@Строка соответствует звонку.
Начало интервала@A task runs from 9.10 to 9.30. It takes ___ minutes. [30/*20]@Вычитаем время начала.
Учёт подготовки@Booking rooms before a meeting is ___ [*preparation/attendance].@Действие предшествует встрече.
Пересечение задач@Two calls run at the same time for ten minutes. Elapsed time is ___ minutes. [*10/20]@Одновременность сокращает общее время.
Человеко-часы@Two people work one hour each. That is ___ person-hours. [one/*two]@Суммируем вклад людей.
Завершённое действие@“Started but not sent.” The message is ___ [delivered/*unfinished].@Начало не означает отправку.
Равное распределение@Each person made four calls. Call counts are ___ [*equal/unequal].@Сравниваем число звонков.
Отсутствие частоты@“Often” gives ___ exact count. [*no/an]@Нет числового значения.
Точная доля@Three days out of six is ___ the days. [all/*half]@Три шестых равны половине.
Пропуск в дневнике@Tuesday’s page is blank. Tuesday’s workload is ___ [necessarily light/*unclear].@Запись могла не состояться.
Ссылка на исполнителя@Lee told Pat that Lee would call. To avoid ambiguity, repeat ___ [Pat/*Lee].@Звонить будет Ли.
Сравнение категорий@Classifying all planning as leisure would ___ work time. [*understate/double]@Рабочие минуты выпадут из учёта.
`),
chapter(`
Как описать проверку, которую можно повторить
Указание “It doesn’t work” сообщает о проблеме, но оставляет читателя без инструкции. Запишите исходное состояние, последовательность действий и ожидаемый результат. Затем отдельно назовите наблюдаемый результат и число повторов. Для инструкции подойдут короткие повелительные формы. При описании выполненной проверки используйте прошедшее время. Если меняли несколько условий сразу, не приписывайте эффект одному из них.
The file disappeared описывает то, что перестало быть видно. The system deleted the file называет действие системы. Первое наблюдение ещё допускает ошибку отображения.
Наблюдения “Reader 2.1, guest account. Open file → click Export. Expected PDF. Blank screen in 2 of 3 trials.” Составьте запись для повторной проверки и предложите изменить один параметр.
Using a guest account in Reader 2.1, open a file and click Export. We expected a PDF but saw a blank screen twice in three trials. Repeat the test with a member account and keep the version unchanged.
Номер версии@“Reader 2.1” identifies the software ___ [author/*version].@Цифры уточняют выпуск.
Начальное состояние@“Start with an empty folder.” The folder should contain ___ files. [*no/two]@Empty задаёт начальное условие.
Последовательность команд@“Log in before opening the file.” First ___ [*log in/open the file].@Before задаёт порядок.
Отсылка к объекту@“Turn the device off.” With a pronoun, say “Turn ___.” [off it/*it off]@It ставится между глаголом и частицей.
Ожидаемый выход@“The app should save a copy.” This describes the ___ outcome. [observed/*expected]@Should называет ожидаемое поведение.
Фактический результат@“Instead, a warning appeared.” We ___ a warning. [requested/*observed]@Записано наблюдение.
Текст сообщения@The screen read “Not found”. Quote it as “___”. [File missing/*Not found]@При цитировании сохраняем слова.
Частичная воспроизводимость@We failed twice in five attempts. Failure was ___ [*intermittent/universal].@Неудачи возникали не каждый раз.
Смена параметра@To isolate the effect of format, vary ___ alone. [*format/time]@Проверяем один фактор.
Повтор без изменений@“Try again with identical settings.” Keep the settings ___ [*unchanged/random].@Условия должны совпасть.
Обходной путь@Printing works, but export still fails. Printing is a ___ [*workaround/permanent fix].@Исходная ошибка остаётся.
Неустановленная причина@The problem vanished after two simultaneous changes. Which change mattered is ___ [obvious/*unclear].@Раздельной проверки не было.
`),
chapter(`
Проверка компетентности и происхождения текста
Авторитет полезен в пределах конкретного вопроса. Сопоставьте утверждение с опытом автора и найдите первичный материал, на который он ссылается. На странице публикации различайте дату выхода, дату обновления и период сбора данных. Если материал оплачен заинтересованной стороной, укажите это обстоятельство и проверьте метод. Сам источник финансирования не решает вопрос об истинности результата.
A lecturer who studies housing указывает область работы. A lecturer quoted in a housing advert сообщает о появлении в рекламе. Из второго описания нельзя вывести первое.
Карточка источника “Transit Weekly, updated 2025. Guest column by a rail operator. Passenger figures from a 2018 survey. No survey link.” Оцените пригодность колонки для доклада о текущем спросе.
The column gives the operator’s perspective, but its figures come from 2018. Updating the page does not update the survey. I would locate the original survey and look for recent passenger data.
Профиль автора@To check an author’s field, read their research ___ [*profile/advert].@Профиль описывает специализацию.
Тематика опыта@For a study of rents, a specialist in ___ is directly relevant. [music/*housing]@Область соответствует вопросу.
Издатель и автор@A journal publishes Eva’s essay. Eva is its ___ [publisher/*author].@Издание предоставляет площадку.
Жанр колонки@An opinion column presents a ___ [*viewpoint/raw dataset].@Жанр предполагает позицию.
Исходная таблица@A news item cites a survey. To verify its numbers, seek the ___ [*survey tables/headline].@Проверяем основу пересказа.
Возраст данных@A 2024 article uses a 2010 census. The data are from ___ [*2010/2024].@Дата публикации не обновляет данные.
История изменений@“Updated yesterday” tells us ___ was revised. [every figure/*the page]@Объём правок неизвестен.
Коммерческая поддержка@“Paid for by the supplier” discloses ___ [independent testing/*sponsorship].@Известен плательщик.
Отсутствие имени@An unsigned post leaves authorship ___ [*unclear/confirmed].@Имя отсутствует.
Нерабочая ссылка@A broken link makes verification ___ [unnecessary/*harder].@Нужен иной путь к источнику.
Следы проверки@“Reviewed by two specialists” describes a ___ [*review process/guarantee].@Рецензирование не гарантирует безошибочность.
Граница доверия@An expert on prices is ___ an expert on safety. [automatically/*not necessarily]@Компетенция зависит от вопроса.
`),
chapter(`
От ожидания к проверяемой гипотезе
Чтобы проверить догадку, укажите, в какой группе, при каком условии и какой результат вы ожидаете. Для учебного проекта подойдёт конструкция If we extend the deadline, we expect more applications. Добавьте период сравнения и признак, который заставит пересмотреть прогноз. Важно различать план действий команды и предположение о мире. Их можно выразить похожими условными фразами.
If numbers fall, we will call members задаёт план. If we call members, numbers may rise выражает гипотезу. Во второй фразе звонок становится условием, а рост — проверяемым ожиданием.
Проверяем идею “Longer museum hours attract more visitors.” В мае было 400 визитов. В июне музей закроется на час позже. Задайте прогноз в визитах, случай его неподтверждения и альтернативное объяснение роста.
If the museum stays open an hour later, we expect more than 400 visits in June. A total of 400 or fewer would not meet that prediction. A new exhibition could also attract visitors.
Управляемое изменение@We adjust hours to study attendance. We change ___ [*hours/attendance].@Часы контролирует команда.
Измеряемый отклик@We count visits after a price cut. The outcome is ___ [price/*visits].@Наблюдаем посещения.
Направленное ожидание@“We expect fewer delays” predicts a ___ [*fall/rise].@Fewer указывает снижение.
Ненаправленный прогноз@“Scores will differ” leaves the direction ___ [*open/fixed].@Не сказано, выше или ниже.
Условная часть@If we ___ earlier tomorrow, more staff may come. [will start/*start]@В обычном условии о будущем ставим Present Simple.
Заданная группа@A claim about evening students concerns ___ [all residents/*evening students].@Закрепляем границу группы.
Окно проверки@“Within 24 hours” sets a ___ [price/*time limit].@Проверка привязана ко времени.
Порог успеха@The target is above 40. A score of 40 ___ it. [*misses/meets]@Равенства недостаточно.
Отрицательный результат@We expected a rise. A fall ___ the prediction. [supports/*challenges]@Направление обратное.
Внешнее изменение@A festival starts during the trial. It is a possible ___ [*alternative explanation/measurement unit].@Событие тоже влияет на поток.
Условие и обещание@“If it rains, we will move indoors” gives a ___ [rain forecast/*backup plan].@Погода не предсказывается.
Следующая проверка@One success calls for ___ before a broad claim. [*replication/certainty]@Нужно проверить устойчивость.
`),
chapter(`
Письмо о намерениях как аргумент
Сильное письмо о намерениях соединяет опыт, вопрос и ресурс программы. После I became interested in назовите конкретное явление. Затем покажите, как прежнее решение обнаружило предел ваших умений. Выберите один семинар или метод, который поможет его преодолеть. Глаголы plan и hope допускают неопределённость, но читателю всё равно нужен результат, который вы хотите получить к концу обучения.
I enjoy reading history сообщает о вкусе. I plan to compare two oral histories задаёт действие и материал. Для отбора вторую фразу можно дополнить основанием выбора.
Вводные “Ran a local reading group. Online attendance fell. Course offers interview methods. Aim — small study of participation.” Составьте абзац заявки без выдуманных наград и готовых выводов.
While running a local reading group, I noticed a fall in online attendance. I want to understand why some readers stopped joining. The interview methods course would help me design a small study of participation.
Конкретное достижение@“I organised six lectures” gives a ___ [personality label/*specific example].@Число и действие проверяемы.
Устойчивый интерес@I am interested in ___ public debates. [*studying/study to]@После in уместно studying.
Намерение автора@I intend ___ two archives. [*to compare/comparing]@Intend to вводит план.
Названный пробел@“I cannot yet code interviews” identifies a ___ [result/*skill gap].@Yet отмечает недостающее умение.
Связь с программой@I need field skills. The course offers ___ [*field training/a literary prize].@Выбираем относящийся ресурс.
Роль в команде@“I assisted the director” means I ___ the director. [*helped/replaced]@Помощь не означает руководство.
Ограниченный замысел@A pilot at one campus studies ___ [all universities/*one setting].@Указано одно место.
Источник мотивации@“After volunteering, I became curious.” Curiosity ___ volunteering. [preceded/*followed]@After задаёт очередность.
Обещание и стремление@“I hope to publish” states an ___ [*aspiration/accomplishment].@Публикация ещё впереди.
Продукт обучения@“A short research report” describes a ___ [motivation/*deliverable].@Отчёт можно представить.
Адресная заявка@Naming a relevant seminar shows ___ [universal expertise/*specific fit].@Показана связь выбора с целью.
Редактура самооценки@To support “I am persistent”, describe a ___ [*setback you overcame/longer adjective].@Нужен пример поведения.
`),
// B2
chapter(`
Выборка, отклик и единица анализа
Начните раздел Methods с круга людей, на которых рассчитан вывод. Покажите, как от этой группы вы перешли к списку доступных адресатов, затем к ответившим и наконец к наблюдениям, включённым в анализ. У одного человека может быть несколько анкет. Уточните, что именно подсчитано. Для незаконченного этапа подходит We have been recruiting, а для уже достигнутого объёма — We have recruited 40 people.
We surveyed 100 visitors допускает разные трактовки числа. We invited 100 visitors and received 63 completed forms разделяет охват приглашения и число полных ответов.
Журнал “Target — all campus commuters. Email list — 200 cyclists. 80 replies, 5 incomplete. One reply per person.” Опишите сбор, долю ответивших, объём полных данных и ограничение.
We invited 200 cyclists by email. Eighty replied, a response rate of 40%. We analysed 75 complete forms. Other commuters were absent from the mailing list, so the results cannot describe the whole campus population.
Целевая совокупность@We want to describe all renters. They are the target ___ [*population/sample].@Цель охватывает всех арендаторов.
Рамка отбора@Names were drawn from a register. The register was the sampling ___ [error/*frame].@Отбор шёл из этого списка.
Неполный охват@An online-only survey excludes those without internet ___ [fees/*access].@Способ связи ограничил участие.
Самоотбор@Anyone could volunteer. The sample was ___ [*self-selected/randomly assigned].@Участники сами решили откликнуться.
Сопоставление по домохозяйствам@We calculate one total per household. We analyse ___ [*households/individuals].@Итог задан на домохозяйство.
Повторные измерения@Ten people each answered twice. We have ___ people. [*ten/twenty]@Замеры и люди различаются.
Доля отклика@Of 80 invitees, 20 replied. The response rate is ___% [*25/40].@20 делим на 80.
Полные анкеты@Of 60 returns, eight lacked dates. ___ included dates. [68/*52]@Вычитаем неполные записи.
Потери при наблюдении@Seven participants left before follow-up. This is ___ [recruitment/*attrition].@Люди выбыли после включения.
Продолжающийся набор@“We have been recruiting since May” foregrounds the ___ [*process/final count].@Длительная форма выделяет процесс.
Достигнутый объём@“We have enrolled 90” specifies a ___ [recruitment method/*count].@Число сообщает достигнутый итог.
Возможное смещение@If unhappy users reply more often, their views may be ___ [absent/*overrepresented].@Выше вероятность их попадания в ответы.
`),
chapter(`
Хронология и независимость свидетельств
Для разбора задержки составьте две колонки. Слева укажите время действия, справа — время и источник сообщения о нём. Past Perfect помогает вернуться к событию, которое предшествует уже названному моменту. Затем выясните, откуда каждый свидетель знает подробности. Две заметки, перепечатавшие одну служебную записку, подтверждают распространение версии, но дают только один исходный рассказ.
By noon the team had sent the file устанавливает верхнюю временную границу. At noon the team sent the file задаёт сам момент отправки. В споре о сроке эта разница существенна.
Материалы “Log — upload 09.55. Deadline 10.00. Two emails at 10.20 quote the same manager saying ‘late’. No receipt log.” Подготовьте нейтральное заключение. Разделите загрузку и получение.
The log shows that the file had been uploaded by the deadline. The two emails repeat a single manager’s account. They do not independently establish a delay. We still need the receipt time.
Предшествующее действие@When we arrived, the meeting had ended. The meeting ended ___ our arrival. [*before/after]@Had ended относит конец к более раннему моменту.
Длительность к моменту@By noon we had been waiting since ten, a wait of ___ hours. [*two/ten]@От десяти до полудня.
Верхняя граница времени@“By Friday” permits completion ___ Friday. [*before/only on]@Возможен ранний срок.
Время отправки@A sent-mail timestamp directly records ___ [reading/*dispatch].@Прочтение требует другого следа.
Разные часовые пояса@Before comparing local timestamps, align the time ___ [formats only/*zones].@Одинаковые часы могут означать разные моменты.
Общий первоисточник@Both articles quote one memo. We have ___ original memo. [two/*one]@Перепечатка не удваивает источник.
Независимая запись@To check a witness account independently, seek a ___ [*separate log/copy of it].@Нужен иной путь получения данных.
Согласие в части@Both witnesses agree on place but differ on time. Agreement is ___ [*partial/complete].@Одна характеристика расходится.
Несовместимые показания@Two exact departure times for one departure conflict. Flag a ___ [consensus/*discrepancy].@Обнаружено расхождение.
Очередность и вина@Pat arrived last. This alone ___ fault. [establishes/*does not establish]@Порядок не объясняет ответственность.
Недостающая метка@No arrival time appears. Journey duration is ___ [zero/*undetermined].@Для длительности нужны две границы.
Точная атрибуция обвинения@“The supplier was late,” said Lou. The allegation comes from ___ [*Lou/the supplier].@Сообщение принадлежит Лу.
`),
chapter(`
Стадия публичного решения
Сначала найдите название документа, орган и дату версии. Consultation draft предлагает текст для обсуждения. Minutes фиксируют ход встречи, а notice может сообщать о следующем этапе. Пассив was proposed оставляет открытым вопрос об авторе инициативы, если далее нет by. Чтобы объяснить документ публике, сохраните его стадию, назовите затронутую группу и выделите ближайшее доступное действие.
A fee has been proposed сообщает об инициативе. A fee has been introduced утверждает, что сбор появился. Даже одобренное предложение может иметь будущую дату начала.
Учебное уведомление “Draft only. The transport committee proposes a weekend charge. Comments close 6 June. No start date has been set.” Подготовьте краткое разъяснение жителям без предположений о праве.
The transport committee is asking for views on a possible weekend charge. Residents can comment until 6 June. The proposal is still a draft and no start date has been announced.
Статус черновика@“Draft for discussion” indicates a ___ [*proposal/final rule].@Текст вынесен на обсуждение.
Инициатор предложения@“Proposed by the panel.” The initiative came from ___ [*the panel/voters].@By указывает инициатора.
Скрытый исполнитель@“The plan was revised.” The editor is ___ [named/*unspecified].@В пассиве нет исполнителя.
Затронутая группа@“Fees for visitors” identifies who would ___ [collect/*pay] the fee.@Visitors названы плательщиками.
Назначение консультации@A call for comments invites ___ [*feedback/automatic approval].@Нужны мнения участников.
Источник полномочия@“The board will vote.” The vote belongs to ___ [*the board/reporters].@Названо действующее лицо.
Перенос голосования или отказ@“Decision deferred” means the decision was ___ [rejected/*postponed].@Решение перенесено.
Начало действия@“Approved in May, effective in July.” Implementation starts in ___ [May/*July].@Effective указывает начало.
Смена редакции@“Version 3 replaces version 2.” The newer text is version ___ [2/*3].@Replaces указывает замену.
Вводящий в заблуждение заголовок@A draft says “may close”. “Will close” is ___ [equivalent/*stronger].@Will повышает определённость.
Обозначение цели@“Designed to reduce noise” states an ___ [*aim/observed reduction].@Намерение ещё не результат.
Перевод на простой язык@“Submissions are invited” can become “Please ___ comments.” [*send/withdraw]@Сохраняем действие адресата.
`),
chapter(`
Протокол как проверяемый пересказ
При конспектировании встречи разделите деловые действия. Suggest вводит предложение, ask whether — вопрос, agree to — согласие на действие. Важнее сохранить статус реплики, чем механически сдвинуть время каждого глагола. Для будущего шага запишите исполнителя, результат и срок. Если этих сведений нет, поставьте to be confirmed. После встречи проверьте относительные даты по календарю самой встречи.
Jo offered to call фиксирует готовность выступить исполнителем. Jo asked Pat to call называет другого исполнителя и оставляет открытым ответ Пэта. Обе реплики легко исказить формулой A call was agreed.
Заседание во вторник. “Mia — Could we add a survey? Alex — I’ll check the cost tomorrow. Pat — Let’s decide after that.” Запишите предложение, обязательство и нерешённый вопрос.
Mia suggested adding a survey. Alex agreed to check the cost on Wednesday. Pat proposed waiting for that information. The group has not yet decided whether to run the survey.
Предложение участника@“We could try a poll.” Lee ___ a poll. [*suggested/ordered]@Could предлагает вариант.
Предложение вести протокол@“Shall I take notes?” Jo ___ to take notes. [refused/*offered]@Shall I выражает предложение помощи.
Просьба председателя в протоколе@“Please check this, Max.” Ana ___ Max to check it. [*asked/promised]@Действовать просят Макса.
Условное согласие участника встречи@“I can help if needed.” The offer is ___ [*conditional/unlimited].@If needed сохраняет условие.
Подтверждённое обязательство@“Yes, I’ll send it.” Sam ___ to send it. [declined/*agreed]@Есть явное согласие.
Возражение в протоколе@“I object to that cost.” Kim ___ the cost. [*challenged/endorsed]@Object выражает несогласие.
Косвенный общий вопрос@“Is it ready?” They asked ___ it was ready. [that/*whether]@Whether сохраняет вопрос да или нет.
Косвенный специальный вопрос@“Where is it?” She asked where ___ [*it was/was it].@Встроенный вопрос имеет прямой порядок.
Отсчёт от дня встречи@On Monday he said “tomorrow”, meaning ___ [Monday/*Tuesday].@Отсчитываем от понедельника.
Адресат поручения@“Nia will send Mo the list.” The owner of this action is ___ [Mo/*Nia].@Отправляет Ниа.
Неутверждённый срок@No date was agreed. Mark the deadline ___ [*to be confirmed/tomorrow].@Не дописываем неподтверждённое.
Разногласие и итог@Two of ten members voted against the motion. The vote was not ___ [contested/*unanimous].@Отрицательные голоса исключают единогласие.
`),
chapter(`
Что можно заключить из совпадения
Сначала назовите наблюдаемую связь, затем рассмотрите несколько объяснений. Если люди, которые пользуются читальным залом, чаще публикуются, работа в зале могла им помочь. Возможно и обратное направление. Активным авторам чаще нужен зал. Наконец, доступ к ресурсам может влиять на оба показателя. Конструкции may have и could have помогают обозначить версии, но читателю нужны также основания для их проверки.
Long hours were associated with fatigue описывает связь. Long hours produced fatigue задаёт причинное направление. Для второго утверждения понадобится обоснование, выходящее за пределы простой совместной встречаемости.
Данные “People who attended optional writing groups submitted more papers. Prior writing experience unknown.” Назовите связь и два правдоподобных объяснения. Запросите дополнительное измерение.
Group members submitted more papers. The sessions may have helped them write. Experienced authors may also have been more likely to join. We should compare submission histories before enrolment.
Описание связи@The measures vary together. This indicates ___ [*association/proof of cause].@Совместное изменение показывает связь.
Направление влияния@Stress may reduce sleep, or poor sleep may raise stress. The second account reverses ___ [measurement/*direction].@Причина и следствие меняются местами.
Общая причина@Heat raises both water sales and fan use. Heat is a ___ [consequence/*common cause].@Один фактор связан с обоими исходами.
Склонность к участию@Keen readers join voluntarily. A group difference may reflect ___ [random allocation/*self-selection].@Группы могли отличаться заранее.
Возможность в прошлом@We are unsure. Noise ___ have disturbed the interview. [must/*may]@May согласуется с неуверенностью.
Прямой психологический вывод@A pause alone ___ that the speaker felt guilty. [shows/*cannot show]@Пауза имеет разные объяснения.
Различение показателей@Submitted papers are not necessarily ___ papers. [*published/submitted]@После подачи следует отбор.
Сравнение до участия@To detect prior differences, inspect records from ___ enrolment. [*before/after only]@Нужен исходный период.
Временной порядок@A change recorded yesterday cannot explain an event that ended ___ [today/*last year].@Предполагаемая причина должна предшествовать эффекту.
Популярный пересказ@A headline turns “linked to” into “prevents”. It adds a ___ claim. [*causal/descriptive]@Prevents утверждает предотвращение.
Конкурирующие версии@Two explanations fit the data. Neither has been ___ [*ruled out/suggested].@Обе версии пока допустимы.
Следующий вопрос@To distinguish explanations, seek evidence on which they ___ [*differ/always agree].@Нужны разные проверяемые ожидания.
`),
chapter(`
Ценности и компромиссы в эссе о выборе
В аналитическом письме различайте утверждение о положении дел и критерий желательного решения. “The quieter room costs more” можно проверить по тарифу и измерениям. “Quiet matters more” требует назвать, для кого и зачем нужна тишина. В условном рассуждении измените один приоритет и покажите, как это повлияет на рекомендацию. Так читатель видит основание выбора и может его оспорить.
If we chose A, we would save time описывает последствие мысленного выбора. We should choose A требует ещё посылки о ценности времени по сравнению с другими преимуществами.
Предложения “A costs £500 and takes one day. B costs £350 and takes three days. Deadline in two days.” Выберите вариант, назовите цену ускорения и условие изменения рекомендации.
Only A meets the current deadline. Saving two days costs an additional £150. If the deadline were extended and cost became the main consideration, I would recommend B.
Описательное высказывание@“A costs £400” is a claim about ___ [*price/fairness].@Цена проверяется по условиям.
Нормативное суждение@“Access should come first” expresses a ___ [*priority/measurement].@Should задаёт ценность.
Открытая позиция@“I want a later start” states a ___ [*preference/hidden motive].@Желаемый вариант назван прямо.
Интерес за позицией@“I need time to commute.” The concern is ___ [prestige/*travel time].@Объяснена причина запроса.
Жёсткое ограничение@With a firm £300 cap, a £350 option is ___ [feasible/*infeasible].@Лимит исключает вариант.
Сопоставление стоимости с выигрышем во времени@Paying £90 more to save three days costs £___ per day saved. [*30/270]@Разницу делим на выигрыш.
Мысленная альтернатива@If costs ___ lower, we would expand. [*were/will be]@Were задаёт гипотетическое условие.
Желаемое состояние@“I wish we had more time” implies time feels ___ [*insufficient/abundant].@Желание расходится с текущей оценкой.
Выгода одной стороны@A saves managers time but burdens staff. Benefits are ___ [identical/*uneven].@Воздействие различается по группам.
Скрытая посылка@“It is faster, so take it” assumes that ___ matters. [colour/*speed]@Связь держится на критерии скорости.
Чувствительность выбора@If changing priorities changes the ranking, the decision is ___ [invariant/*sensitive] to priorities.@Порядок зависит от критерия.
Условная рекомендация@“Choose B provided funding arrives.” B depends on ___ [attendance/*funding].@Provided указывает обязательное условие.
`),
chapter(`
Контрфакт и ошибка задним числом
После завершения проекта полезно отделить то, что было известно к моменту решения, от сведений, появившихся позже. В конструкции If we had known, we might have changed course первая часть задаёт воображаемую историю, вторая — возможное следствие. Сформулируйте механизм связи и условие, при котором альтернативное действие всё равно не сработало бы. Это помогает извлечь урок без выдуманной неизбежности.
We could have applied допускает упущенную возможность. We would have won утверждает определённый исход в альтернативном сценарии. Возможность подать заявку не гарантирует победы.
Хронология “Deadline Monday. A warning was sent Friday but first read Tuesday. Extensions required approval.” Напишите разбор с упущенным действием, ограничением и новой процедурой.
The team read the warning after the deadline. Had we read it on Friday, we could have requested an extension. Approval was not guaranteed. We will assign someone to check warnings each morning.
Исходная временная точка@To judge Friday’s decision, first reconstruct what was known ___ [next week/*on Friday].@Оцениваем доступные тогда сведения.
Поздний сигнал@The alert came after the vote. It ___ informed the vote. [must have/*could not have]@Позднее сообщение не могло повлиять.
Условие в прошлом@If we ___ earlier, we might have caught the train. [*had left/leave]@Воображаемое прошлое задаёт Past Perfect.
Нереализованный шанс@“We could have asked” expresses an available ___ [*option/guarantee].@Существовала возможность действия.
Вывод с оговоркой@A refund was possible but uncertain. We ___ have received one. [*might/must]@Might ограничивает уверенность.
Смешанное условие@Had we renewed, we would still have access ___ [last year only/*now].@Прошлое решение связано с настоящим.
Скрытая зависимость@Approval depended on a vote. Applying alone was ___ [sufficient/*insufficient].@Решение оставалось за другими.
Наблюдаемая история@We chose A only. The outcome under B is ___ [recorded/*unobserved].@Второй путь не реализован.
Знание исхода@“It was obvious all along” after a surprise risks ___ bias. [*hindsight/sampling]@Знание итога искажает прежнюю оценку.
Альтернативный барьер@Both routes were closed. Switching routes ___ solved the problem. [*would not have/would certainly have]@Препятствие сохранялось.
Персональное обвинение@A missed deadline alone does not establish ___ [lateness/*intent].@Намерение требует отдельных оснований.
Исправимая процедура@To prevent unread alerts, assign responsibility for ___ [*checking them/renaming the project].@Изменение адресует механизм сбоя.
`),
chapter(`
Критический отзыв на рекомендацию
Перескажите предложение в форме, которую его сторонник мог бы признать своей. Затем проверьте, измеряет ли приведённый показатель именно желаемый эффект. Назовите сильную сторону проекта, существенное ограничение и данные, способные изменить оценку. Если рекомендация касается будущего, отделите текущие наблюдения от прогноза. Укажите дату, к которой можно будет проверить обещанный результат.
By June we will have trained 50 tutors прогнозирует объём работы к сроку. By June students will write better прогнозирует результат обучения. Для двух обещаний нужны разные проверки.
Предложение “Make the workshop compulsory. Ninety per cent of attendees enjoyed it. No writing samples were collected.” Дайте отзыв, признайте сильное свидетельство и спланируйте проверку до следующего семестра.
The workshop appears popular among attendees. Enjoyment alone cannot establish improvement in writing or justify compulsory attendance. Before next term, we should compare writing samples assessed against the same criteria and ask non-attendees about barriers.
Предмет рекомендации@“Extend the pilot.” The proposal concerns ___ [cancellation/*duration].@Extend продлевает пробный период.
Справедливый пересказ@“Try one evening” is closest to ___ [*a limited test/permanent expansion].@Одна проба не обещает расширения.
Уместность свидетельства@Satisfaction scores directly assess ___ [*satisfaction/learning gains].@Показатель измеряет отношение.
Круг ответивших@Only attendees replied. The poll cannot directly represent ___ [*non-attendees/respondents].@Отсутствующие не ответили.
Объём оказанной услуги@“Twelve workshops delivered” is a measure of ___ [*output/skill gained].@Посчитаны проведённые мероприятия.
Изменение навыка@To assess learning, compare equivalent tasks before and ___ training. [only before/*after]@Нужен повторный замер.
Будущий завершённый этап@By May we ___ the review. [were conducting/*will have completed]@Future Perfect задаёт итог к сроку.
Ход опроса на будущий момент@At noon tomorrow we ___ witnesses. [*will be interviewing/interviewed]@Действие идёт в будущий момент.
Сильное возражение@A major access objection concerns who ___ attend. [already did/*cannot]@Проверяем исключённую группу.
Общее основание сторон@Both sides value fairness. Fairness is ___ ground. [disputed by both/*common]@Совпадает исходная ценность.
Условие пересмотра@“I would reconsider if scores rose” specifies evidence for ___ [refusing all change/*revision].@Указано, что изменит вывод.
Соразмерность вывода@A small voluntary trial best supports ___ [*further testing/universal success].@Вывод ограничен охватом пробы.
`),
// C1
chapter(`
Из области интереса в исследовательский вопрос
Сверните предмет в короткую именную группу, затем разверните её обратно в вопрос. В цепочке evening library access policy главное слово policy, но связи между остальными словами требуют расшифровки. Назовите группу, период, сравнение и наблюдаемый показатель. Если вас интересует доступность, решите, чем она будет измеряться. Число визитов даёт другую картину, чем доля людей, способных прийти после работы.
Does evening access promote inclusion? ставит содержательную проблему, но оставляет inclusion неопределённым. How did the share of employed users change after hours were extended? проверяет один аспект проблемы и не обещает выявить причину.
Проект “Campus study space equity. Records show entry times and programme type for two terms. Hours extended in term two.” Сформулируйте вопрос, назовите наблюдаемый признак и предел его интерпретации.
How did the share of evening entries by part-time students differ between the two terms? I would count entries after 6 p.m. as evening entries. Entry records alone cannot tell us whether students found a suitable place to study.
Главное слово термина@A student travel survey is a kind of ___ [travel/*survey].@Правый компонент задаёт класс.
Смысловая связь имён@“A review of grants for artists” concerns grants ___ artists. [*awarded to/reviewed by]@For обозначает получателей.
Конструкт и индикатор@If attendance stands for engagement, attendance is the ___ [construct/*indicator].@Наблюдаем посещение.
Операциональное определение@“Late means more than ten minutes after opening” sets a ___ [*measurable threshold/moral judgement].@Правило задаёт наблюдаемую границу.
Доступность признака@A log stores dates only. The log records ___ [motivation/*timing].@Намерение в журнал не записано.
Уровень анализа@One estimate per institution supports comparison across ___ [*institutions/individual students].@Уровень агрегирования задан.
Группа сравнения@To contrast remote and on-site workers, we need records for ___ [*both groups/remote workers alone].@Сравнение требует второй группы.
Согласование периода@Annual totals cannot resolve variation ___ [between years/*within a week].@Годовое обобщение скрывает дни.
Описательный вопрос@“How common is X?” asks about ___ [mechanism/*prevalence].@Common относится к распространённости.
Объяснительный вопрос@“Through what process does X affect Y?” asks about a ___ [*mechanism/count].@Ищем путь воздействия.
Вопрос с заданным выводом@“Why did the reform fail?” presumes ___ [success/*failure].@Why принимает событие как данность.
Подмена исходного понятия@Equating logins with understanding risks measuring ___ [*activity/comprehension directly].@Действие служит лишь косвенным признаком.
`),
chapter(`
Парафраз, цитата и интеллектуальное авторство
При пересказе отделите ход мысли от словесной формы. Закройте источник, воспроизведите отношения между идеями, затем проверьте, остались ли прежними группа, условие, направление и сила вывода. Заимствованную идею атрибутируйте даже при полной смене синтаксиса. Дословное выражение выделите как цитату и укажите место согласно принятому стандарту. Одна ссылка не превращает почти дословное копирование в самостоятельный пересказ.
Lane reports fewer errors among volunteers сохраняет группу и наблюдаемый результат. Lane proves that volunteering prevents errors заменяет отбор участников вмешательством, а сообщение — причинным доказательством.
Учебный источник “Ng, 2022, p. 8. Among returning visitors, shorter forms were linked to fewer incomplete bookings.” Напишите парафраз с автором и годом. Отдельно назовите вопрос, который источник оставляет открытым.
Ng (2022, p. 8) reports that repeat visitors were less likely to leave a booking unfinished when forms were shorter. Whether the same pattern holds for first-time visitors remains unclear.
Атрибуция идеи@An idea restated entirely in your words still requires ___ [quotation marks/*attribution].@Источником идеи остаётся автор.
Дословная короткая фраза@In running prose, distinctive wording copied verbatim needs citation and ___ [*quotation marks/synonym swaps].@Показываем границы дословного заимствования.
Мозаичное копирование@Keeping the source syntax and swapping a few words risks ___ [*patchwriting/synthesis].@Перестановки могут маскировать близкое копирование.
Смысловая компрессия@A one-sentence account of a whole article is usually a ___ [*summary/transcript].@Оставлена основная мысль.
Локатор цитаты@“p. 18” directs the reader to a ___ [publication year/*page].@Локатор указывает место.
Непрочитанный оригинал@If you read Lane only through Wu, disclose the ___ [*secondary route/direct inspection].@Нельзя утверждать личное знакомство с оригиналом.
Сохранение условия@“Only in winter” becomes misleading if the paraphrase says ___ [during winter/*year-round].@Расширение периода меняет смысл.
Сохранение квантора@“Several respondents” cannot safely become ___ [some respondents/*all respondents].@Несколько ответов не представляют всех.
Сила глагола сообщения@Replacing “suspects” with “demonstrates” ___ the claim. [weakens/*strengthens]@Demonstrates предполагает доказательство.
Субъект оборота@Having checked the source, ___ revised the summary. [*the writer/the summary]@Источник проверял человек.
Разделение голосов@“I take this to imply” marks the current writer’s ___ [quotation/*interpretation].@Вывод принадлежит автору пересказа.
Граница ссылки@If one citation could refer to two claims, clarify its ___ [*scope/font size].@Нужна однозначная связь с мыслью.
`),
chapter(`
Как превратить таблицу в раздел Results
Подпишите числитель, знаменатель и единицу. Сравнивая доли, различайте изменение в процентных пунктах и относительное изменение к исходному значению. Если доля растёт с 20% до 30%, разница равна 10 пунктам, а прирост относительно прежней доли — 50%. В подписи назовите сравниваемые группы и период. В тексте выделите важный контраст. Пояснение механизма вынесите в обсуждение, если данные его не устанавливают.
The rate rose to 30% называет конечный уровень. The rate rose by 30% задаёт относительное изменение. При исходных 20% во втором случае конечный уровень равен 26%.
Учебная таблица “Applications accepted. Spring — 30 of 100. Autumn — 45 of 180.” Сопоставьте количество и долю. Покажите разницу в пунктах и объясните кажущееся противоречие.
Acceptances rose from 30 in spring to 45 in autumn, while the acceptance rate fell from 30% to 25%, a decline of five percentage points. Applications grew faster than acceptances.
Знаменатель доли@For 18 successes in 60 attempts, the denominator is ___ [18/*60].@Делим на все попытки.
Процентные пункты@A rise from 12% to 15% equals ___ percentage points. [*three/twenty-five]@Вычитаем исходную долю.
Относительный прирост показателя@A rise from 12% to 15% is a relative increase of ___% [*25/3].@Три делим на двенадцать.
Верхнее значение показателя@The final tally was 80, up from 50. It rose ___ 80. [by/*to]@To вводит результат.
Разность уровней@Costs fell from £90 to £70. They fell ___ £20. [to/*by]@By вводит разность.
Нулевая база@From zero to six, conventional relative growth is ___ [600 per cent/*undefined].@Относительная формула требует деления на ноль.
Вклад знаменателя@With 20 awards fixed, doubling applicants ___ the award rate. [*halves/doubles]@Числитель остаётся прежним.
Медиана ряда@For 2, 3 and 40, the median is ___ [*3/15].@Берём серединное значение.
Среднее ряда@For 2, 3 and 40, the arithmetic mean is ___ [3/*15].@Сумму 45 делим на три.
Объединённая доля@Pooling 1 of 2 and 9 of 98 gives ___% [50/*10].@Всего десять из ста.
Усечённая шкала@Starting a bar chart at 98 can ___ small differences near 100. [*exaggerate/eliminate]@Длина столбца меняется непропорционально величине.
Эллипсис сравнения@The rate in A exceeds ___ in B. [*that/the participants]@That замещает сопоставимый показатель.
`),
chapter(`
Где заканчиваются данные и начинается объяснение
Раздел Discussion связывает наблюдение с возможным механизмом и проверяет его границы. Сначала сформулируйте результат без догадки о причине. Далее назовите объяснение и соперничающую версию, которую имеющийся материал не исключает. Завершите абзац прогнозом, по которому версии можно различить. Слова may и potentially не компенсируют пропущенную логику. Указывайте, к какой части фразы относится неуверенность.
The decline may reflect lower demand ставит под вопрос объяснение уже наблюдаемого падения. Demand may have declined выражает неуверенность в самом изменении спроса. Во втором случае число обращений служит лишь косвенным показателем.
Дано “Recorded complaints fell from 60 to 36 after a new form was introduced. The phone line also closed.” Напишите обсуждение с двумя версиями и новым источником проверки.
Recorded complaints fell by 40%. Service may have improved, but losing the phone option could also have discouraged reporting. An independent survey of unresolved problems, including among former callers, would help distinguish these explanations.
Локализация сомнения@“The fall may reflect demand” questions the ___ [*explanation/fall itself].@May относится к интерпретации.
Модальность наблюдения@“There may have been a fall” leaves the decline ___ [*uncertain/established].@Сомнение касается самого события.
Ограничение местом@“At the two sites studied” restricts the ___ [*setting/mechanism].@Вывод привязан к двум площадкам.
Отсутствие обнаружения@“We detected no effect” ___ that the effect is zero. [*does not prove/proves]@Метод мог не выявить эффект.
Неоднозначная оценка@A range spanning gains and losses leaves the direction ___ [certain/*unclear].@Допустимы изменения обоих знаков.
Альтернативный механизм@Two possible explanations for fewer recorded thefts are fewer reports and ___ [*fewer thefts/more reports of the same thefts].@Различаем событие и регистрацию.
Изменение инструмента@Switching questionnaires mid-study threatens ___ [participant numbers/*comparability].@Мог измениться способ измерения.
Область экстраполяции@Applying a campus finding nationwide extends its ___ [sample already observed/*scope].@Новые регионы не наблюдались.
Роль уступки@“Although participation was low” acknowledges a ___ [*limitation/guarantee].@Уступка называет слабое место.
Согласованность с версией@“Consistent with X” means X is ___ [proven unique/*compatible].@Допустимы и другие версии.
Различающая проверка@If theories predict opposite trends in July, study ___ [May alone/*July].@Именно в июле ожидания расходятся.
Устранение избыточной оговорки@“It may possibly perhaps reflect X” can be shortened to “It ___ reflect X.” [must/*may]@Одной оговорки достаточно.
`),
chapter(`
Как распутать условие в регламенте
Разберите учебную формулировку по смысловым частям. Кто действует, с каким предметом, при каком условии и в течение какого срока? Прежде чем пересказывать, найдите определения и исключения. Отмечайте, к какому действию относится каждое определение. Если остаются два разумных прочтения, предложите две редакции и запросите выбор автора. Здесь разбирается английский текст вымышленного проекта, без вывода о юридической силе.
Share the report with approved partners ограничивает круг адресатов. Share the approved report with partners ограничивает документ. Оба ограничения можно совместить, назвав каждое при его существительном.
Инструкция “Staff may send summaries to partners if the chair agrees. Partners include guest researchers. Raw files are excluded.” Ответьте, можно ли обещать гостю исходные данные, и изложите разрешённый порядок.
Guest researchers count as partners under this instruction. Staff may send them summaries with the chair’s approval. The permission does not cover raw files, so I cannot promise access to those files.
Адресат разрешения@“Editors may distribute copies.” The named actors are ___ [readers/*editors].@Право действия дано редакторам.
Предмет ограничения@“Only summaries may be shared.” Sharing is limited by ___ [day of week/*document type].@Only относится к summaries.
Открытый перечень@“Includes, but is not limited to” signals a ___ list. [closed/*non-exhaustive]@Допускаются другие элементы.
Закрытый перечень@“A member means only X or Y” explicitly ___ Z. [includes/*excludes]@Only ограничивает определение.
Необходимое согласование@“Only if cleared” makes clearance ___ [*necessary/optional].@Без согласования условие нарушено.
Чтение оговорки с except@“All files except drafts” leaves ___ outside the set. [*drafts/final files]@Except исключает черновики.
Прикрепление определения@In “signed copies for visitors”, signed describes ___ [*copies/visitors].@Подписаны экземпляры.
Условность разрешения@“You may publish provided Lee agrees.” Publication is ___ [*conditional/compulsory].@May разрешает при условии.
Отправная точка срока@“Within five days of receipt” uses ___ as the reference event. [*receipt/dispatch]@Отсчёт связан с получением.
Параллельные требования@“Bring a pass and ID.” A pass alone is ___ [enough/*insufficient].@And соединяет два требования.
Неясность местоимения@“Ana told Jo she could publish.” Without context, “she” is ___ [unmistakable/*ambiguous].@Возможны обе участницы.
Уточняющее редактирование@To fix “promptly” where timing matters, specify a ___ [*deadline/synonym for quickly].@Срок делает требование проверяемым.
`),
chapter(`
Записка о публичном решении
Адресат аналитической записки должен выбрать действие. Начните с вопроса, срока и варианта, который вы считаете предпочтительным. Сравните с сохранением текущего порядка по одинаковым критериям. Укажите, кто получит выгоду, кто понесёт издержки и чей голос мог не попасть в обсуждение. Условная инверсия Should costs rise позволяет кратко задать резервный ход. Обозначьте, кто отслеживает условие.
A majority of respondents supported the plan сообщает о полученных ответах. A majority of residents supported the plan распространяет вывод на население. Для такого перехода потребуется обосновать представительность.
Вводные “Current library hours cost £0 extra. Sunday opening costs £600 a month. Online poll of 80 registered users, 60 in favour. Trial budget £1,200.” Подготовьте записку с рекомендацией и проверкой интересов неучтённой группы.
I recommend a two-month Sunday trial at £1,200 rather than retaining the current hours. Three quarters of poll respondents support the proposal. The poll did not reach unregistered residents. Staff should invite their views in person and report Sunday usage before any extension.
Точка выбора@“Should we extend the service?” frames a ___ [historical record/*decision].@Адресат выбирает дальнейший шаг.
Сценарий без изменений@Retaining current hours represents the ___ [expansion/*status quo].@Сохраняется действующий вариант.
Добавочные расходы@Raising monthly costs from £800 to £950 adds £___ [950/*150].@Ищем разность затрат.
Длительность пилота@£900 funds ___ months at £300 per month. [six/*three]@Делим бюджет на месячные затраты.
Распределение выгоды@An evening service primarily benefits users unavailable ___ [at any time/*during the day].@Изменяется доступ вне дневного графика.
Издержки персонала@An extra shift affects the workload of ___ [*staff/readers alone].@Смены работают сотрудники.
Голос меньшинства@With 72 yes votes out of 100, ___ did not vote yes. [*28/72]@Остаток включает возможные воздержания.
Предел опроса@A members-only poll directly captures the views of ___ [all neighbours/*responding members].@Зафиксированы ответы участников.
Охват консультации@To hear from offline residents, add ___ [*in-person sessions/another web form].@Нужен иной канал.
Условная инверсия@___ costs exceed the cap, pause the trial. [*Should/Were]@Should сочетается с базовой формой exceed.
Распорядитель мониторинга@“The clerk will track costs.” Monitoring rests with ___ [*the clerk/the users].@Обязанность названа прямо.
Критерий продления@“Renew only if visits rise” makes growth a ___ [*prerequisite/certainty].@Условие ещё не прогноз.
`),
chapter(`
Близкое чтение и конкурирующие интерпретации
Для close reading выберите короткую деталь, которая нарушает ожидание. Перепишите её нейтрально и сравните, что исчезло. Повтор, пауза, порядок слов или неожиданное обращение могут изменить отношение к сцене. Затем предложите иную интерпретацию и найдите подробность, которая помогла бы выбрать между версиями. Не превращайте речевую особенность персонажа в утверждение о взглядах автора.
He remembered the date сообщает о памяти героя. It was the date he remembered выделяет дату среди возможных подробностей. Читатель может заподозрить, что герой забыл нечто важнее, но текст ещё не указывает, что именно.
Микротекст “She set out two cups. ‘Of course I knew,’ she said. The second cup stayed clean.” Постройте две интерпретации, опираясь на одну деталь. Назовите недостающий контекст.
The clean cup may suggest a visit that never happened. It may also mark an old habit that survives a loss. The contrast between two prepared places and one unused cup supports both readings. We need to know what she expected that day.
Самоисправление@“I promised — no, I offered.” The speaker revises the ___ [date/*commitment].@Offer слабее promise.
Фокус расщеплённой фразы@“It was Anna who left” foregrounds the ___ [*person/destination].@Выделено имя.
Выдвижение объекта@“That letter I kept” puts the ___ first. [subject/*object]@Письмо — объект kept.
Деталь повторения@“Again, again, again” creates emphasis through ___ [*repetition/omission].@Слово звучит трижды.
Прерванная реплика@“I was about to—” leaves the action ___ [fully specified/*unfinished].@Обрыв не позволяет восстановить действие однозначно.
Ироническое несоответствие@“Perfect timing,” she said as the train vanished. The context invites ___ [literal praise only/*irony].@Событие противоречит простой похвале.
Дистанция обращения@Switching from “Tom” to “Mr Reed” may increase ___ [grammatical number/*social distance].@Меняется степень формальности.
Оценочная лексика@“He strutted in” adds more attitude than “He ___ in.” [*walked/strutted]@Walked нейтральнее.
Фигура умолчания@“She opened the envelope. The room went quiet.” Its contents are ___ [*withheld/quoted].@Содержание письма не приведено.
Чтение против ожидания@To challenge a reading of joy, seek a detail suggesting ___ [*unease/delight].@Нужен противоречащий признак.
Принадлежность реплики@A character’s insult gives direct evidence of the ___ language. [*character’s/novelist’s everyday]@Различаем автора и персонажа.
Предел вывода из детали@An empty chair alone ___ the guest’s death. [establishes/*cannot establish]@Отсутствие имеет несколько объяснений.
`),
chapter(`
Синтез литературы и устройство обзора
В рабочей таблице отведите источникам строки, а вопросам, методам, участникам и результатам — столбцы. Затем пишите абзац по общему вопросу, используя источники как свидетельства. До объявления противоречия проверьте, измеряли ли авторы одно и то же в сопоставимых обстоятельствах. Назовите, где именно искали работы, прежде чем объявлять пробел во всей дисциплине. При неполном поиске ограничьтесь прочитанным корпусом.
A studies attendance. B studies achievement даёт перечень. Both examine evening courses, but only B assesses achievement формулирует общую проблему и содержательное различие.
Карточки учебных работ “Rao (2021) — online option, more enrolments. Liu (2023) — same option, unchanged completion rate. Khan (2024) — interviews, easier access for carers.” Напишите синтез и укажите, какой вывод пока недоступен.
Online provision may broaden access without changing completion rates. Rao (2021) reports higher enrolment, and carers interviewed by Khan (2024) describe easier access. Liu (2023) finds no change in completion rates. These studies leave the effect on learning quality unresolved.
Тематическая организация@A review grouped by research questions is organised by ___ [author surname/*theme].@Разделы отвечают на вопросы.
Методологическая группировка@Separating surveys from interviews groups studies by ___ [*method/date].@Деление основано на сборе данных.
Общая ось сравнения@To compare drop-out rates, first align definitions of ___ [*drop-out/funding].@Сопоставляем один исход.
Сведение сходных выводов@Both studies report shorter waits. Their findings ___ on waiting time. [conflict/*converge]@Совпадает направление результата.
Ложное противоречие@More applicants and fewer graduates concern ___ outcomes. [*distinct/identical]@Вход и выпуск различаются.
Проверка пересечения@Two papers analyse the same interviews. Their data sets ___ [are independent/*overlap].@Один материал использован дважды.
Объяснение расхождения@A change in measurement offers a possible ___ explanation. [chronological only/*methodological]@Сменился способ измерения.
Граница поиска@A search limited to English may omit work in ___ [*other languages/English only].@Язык был критерием отбора.
Пробел в корпусе@“None of the six papers reports costs” limits the claim to ___ [*six papers/all research].@Указана рамка обзора.
Переход от известного@“Both studies measured access. This measure…” begins with ___ information. [unrelated/*given]@Measure возвращает к предыдущей теме.
Ссылка при противопоставлении@To distinguish two authors’ claims, attach each citation to its ___ [*respective claim/title page].@Читатель видит источник каждого тезиса.
Собственный вклад обзора@Explaining why results differ adds ___ beyond a list of studies. [alphabetisation/*synthesis]@Автор связывает данные с методами.
`),
// C2
chapter(`
Реконструкция посылок и область отрицания
Прежде чем опровергать довод, восстановите переход от посылок к заключению. Попробуйте подобрать случай, в котором посылки истинны, а вывод ложен. Если это возможно, решите, чего не хватает для строгого вывода или задумано ли рассуждение как вероятностное. Особенно внимательно читайте only, unless и отрицание рядом с квантором. Для спорной конструкции выпишите по одному недвусмысленному парафразу каждого прочтения.
Not all proposals failed допускает как частичный, так и полный успех при двоичном исходе. No proposal failed исключает любую неудачу. Отрицание перед all меняет охват всего утверждения.
Реконструируйте аргумент “Only shortlisted candidates can be hired. Mara was shortlisted. Therefore Mara will be hired.” Дайте контрпример и предложите корректный вывод.
Shortlisting is necessary for appointment, but it does not guarantee it. Two people might be shortlisted for one post and Mara might be the unsuccessful candidate. We can conclude only that she satisfies the shortlisting requirement.
Логический вывод из not every@“Not every reader agreed” entails that ___ reader did not agree. [*at least one/every]@Достаточно одного несогласного случая.
Отсутствие исключений@“None objected” entails ___ objections from the group. [some/*zero]@Отрицание охватывает всех.
Необходимое требование@“Only graduates may apply.” Being a graduate is ___ for eligibility. [*necessary/automatically sufficient]@Другие условия остаются возможными.
Достаточное основание@“Every valid entry wins.” Validity is ___ for winning. [*sufficient/irrelevant]@Правило гарантирует выигрыш.
Обращение импликации@If A implies B, observing B alone ___ A. [*does not establish/establishes]@У B возможны иные основания.
Отрицание следствия@If A entails B and B is false, A must be ___ [true/*false].@Истинное A потребовало бы B.
Слабое чтение some@“Some agreed, perhaps all” leaves unanimity ___ [*possible/excluded].@Продолжение снимает вывод о неполноте.
Отрицание доказанности@“Not proven false” is ___ “proven true”. [equivalent to/*weaker than]@Отсутствие опровержения не даёт доказательства.
Охват наречия only@“Only Jo reviewed the draft” restricts the identity of the ___ [*reviewer/document].@Only стоит перед Jo.
Встроенное допущение@“When did you abandon neutrality?” presupposes ___ [continued neutrality/*a departure from neutrality].@Вопрос требует даты предполагаемого события.
Роль контрпримера@One exception defeats a strictly ___ claim. [probabilistic/*universal]@Для универсальности исключения недопустимы.
Скрытый критерий@“Cheaper, therefore preferable” needs a premise about the weight of ___ [duration/*cost].@Переход зависит от ценности экономии.
`),
chapter(`
Корпусная проверка употребления
Чтобы судить о норме по корпусу, запишите поисковый запрос, вариант языка, жанр и период. Просмотрите строки с окружением найденного слова. Уберите совпадения в другом значении и решите, учитывать ли повторы одной публикации. При разном объёме подкорпусов сопоставляйте числа на одинаковое количество слов. Проверьте также распределение по документам. Автор с необычной привычкой способен создать видимость общей нормы.
The phrase occurs more often in this collection относится к подсчёту. The phrase is preferred by speakers требует отдельного основания для вывода о предпочтениях и о людях за пределами коллекции.
Учебные подкорпусы “A — 30 hits in 300,000 words, 26 in one text. B — 24 hits in 120,000 words, one in each of 24 texts.” Сравните частоты на миллион и распределение.
A has the higher raw count, yet its normalised rate is 100 occurrences per million words, compared with 200 in B. Most of A’s examples come from a single text. The expression is more widely distributed across the sampled texts in B.
Единица подсчёта@Three repetitions of one word produce three ___ [*tokens/types].@Считаем отдельные употребления.
Словарная форма@Grouping write, writes and wrote under WRITE uses a ___ [punctuation mark/*lemma].@Разные формы сведены к одной единице.
Точная последовательность@An exact search for “take part” may miss “___ part”. [*took/take]@Изменилось написание глагола.
Контекстное окно@A concordance displays the search term in ___ [*context/isolation only].@Видно ближайшее окружение.
Многозначное совпадение@For financial uses of bank, exclude references to ___ banks. [central/*river]@Убираем другое значение.
Сравнимая частота@Six hits in 60,000 words equal ___ per million. [*100/10]@Умножаем долю на миллион.
Распределение по текстам@Fifty hits in one essay show limited ___ across documents. [frequency within it/*dispersion]@Вхождения сосредоточены в одном тексте.
Дубликаты изданий@Counting reprints as fresh documents may ___ apparent reach. [eliminate/*inflate]@Повторы повышают видимую распространённость.
Смешение регистров@Comparing legal prose with conversation confounds region with ___ [*register/spelling alone].@Меняется сфера общения.
Временная сопоставимость@For a regional comparison, match samples by decade to limit ___ effects. [punctuation/*period]@Так сокращаем влияние времени.
Нулевая выдача@No matches in this corpus means the form is ___ [impossible/*unattested here].@Результат ограничен коллекцией.
Частотность и норма@Frequent informal usage does not establish suitability for a ___ [*formal submission/corpus count].@Жанр задаёт отдельные требования.
`),
chapter(`
Сравнительное эссе о голосе и эпохе
Выберите общий вопрос, для которого второй текст меняет прочтение первого. Например, как героиня узнаёт, что общество считает приличным? Сначала найдите носителя оценки. В несобственно-прямой речи третье лицо повествования может сочетаться с вопросами и дейктическими словами героя. Отличайте эту гипотезу от установленного факта о биографии автора. Исторический контекст нужен там, где он помогает проверить конкретное чтение.
She wondered whether she could leave прямо называет мыслительный акт. Surely she could leave now? может передавать внутреннюю реплику через повествование без вводящего глагола. Выбор зависит от соседних фраз.
Сравните два фрагмента. A “They called her independent. She shut the ledger. Independent, was she?” B “She signed the ledger alone, as she had every Friday.” Покажите, как два способа рассказа меняют смысл самостоятельности.
In A, the public label returns as a question that may belong to the woman herself. B locates independence in a repeated action without naming it. Read beside B, A makes the distance between social praise and private doubt especially visible.
Общий ракурс@“How do both scenes stage refusal?” supplies a comparative ___ [publication date/*lens].@Один вопрос объединяет сцены.
Носитель повествования@“I remember” identifies a first-person ___ [publisher/*narrator].@Говорит повествователь.
Фокализация@If readers see only what Mae sees, perception is filtered through ___ [*Mae/the printer].@Точка доступа связана с героиней.
Рамка чужой мысли@“He thought that...” explicitly introduces ___ [direct dialogue/*reported thought].@Есть глагол мысли и придаточное.
Дейксис героя@In “She would leave tomorrow”, tomorrow may reflect the character’s ___ [*present/age].@Завтра отсчитывается из точки персонажа.
Оценка без кавычек@“How absurd it all was!” may carry an unmarked ___ [calendar date/*judgement].@Absurd даёт оценку.
Мотив и повтор@An image recurring at each farewell may function as a ___ [*motif/footnote].@Повтор связывает разные сцены.
Нарушение ритма@After a long flowing sentence, “Gone.” produces a ___ [*break/continuation at equal length].@Резкое сокращение меняет ритм.
Историческая семантика@To test an older sense, consult examples from the ___ [*period in question/future only].@Нужно употребление той эпохи.
Риск анахронизма@Projecting a modern category onto an earlier text risks ___ [typography/*anachronism].@Исторический перенос требует основания.
Герой и биография@A fictional marriage alone cannot document the novelist’s ___ [plot/*marital history].@Фабула не служит биографической записью.
Сравнительный выигрыш@A strong comparison shows how reading B ___ our account of A. [*reshapes/merely duplicates]@Нужен содержательный эффект сопоставления.
`),
chapter(`
Перевод аргумента между дисциплинами
Уточните, что в каждой дисциплине считается наблюдением, объяснением и достаточным основанием для действия. Одно и то же слово evidence может относиться к статистической оценке, записанному опыту или текстовой детали. Сведите материалы на уровне общего вопроса, сохранив единицы и способы получения выводов. Если команда переходит от описания к рекомендации, обозначьте ценности и допущения, на которых основан этот переход.
The panel found that access was unequal передаёт вывод о положении дел. The panel recommended that access be widened передаёт предложение. Форма be после recommended обозначает желательное действие в этой редакции.
Два источника “Travel survey — median trip fell from 40 to 30 minutes. Interviews — wheelchair users describe new transfer barriers.” Подготовьте междисциплинарное резюме с предложением собрать ещё один вид данных.
The median journey became ten minutes shorter. Interview accounts nevertheless identify transfer barriers for wheelchair users. The two findings concern different dimensions of access. We recommend that the team measure transfer times separately for users with different mobility needs.
Значимость и ценность@Statistical significance alone does not establish practical ___ [sample size/*importance].@Масштаб пользы требует отдельной оценки.
Измерение и переживание@Interviews about feeling welcome provide accounts of ___ [*experience/population prevalence].@Личные рассказы описывают опыт.
Единица текстового анализа@For a claim about a metaphor, quote the relevant ___ [response rate/*passage].@Интерпретация требует текстовой опоры.
Межгрупповая неоднородность@An overall improvement can conceal losses in a ___ [complete total only/*subgroup].@Средняя картина скрывает различия.
Различие вопросов@Travel time and perceived safety capture ___ dimensions. [*different/identical]@Измеряются разные свойства.
Взаимодополнение методов@Counts show how often, interviews explore why. The approaches can be ___ [interchangeable in every respect/*complementary].@Методы выполняют разные функции.
Источники расхождения@Before declaring conflict, check whether both fields define access ___ [*alike/arbitrarily].@Термин может обозначать разное.
От данных к норме@“We ought to prioritise access” adds a ___ premise. [numerical/*normative]@Ought задаёт должное.
Форма рекомендации@The committee recommends that each case ___ reviewed. [*be/has]@В этой конструкции нужен пассив be reviewed.
Статус экспертной позиции@“The economists propose” attributes a view to ___ [all participants/*one discipline].@Названа отдельная группа.
Термин для общей аудитории@Glossing “attrition” as “participants leaving the study” makes the term ___ [*more accessible/more technical].@Описание раскрывает процесс.
Сведение без усреднения@Combining quotations and counts in a narrative requires ___ [*interpretation/a single arithmetic mean].@Материалы не образуют один числовой ряд.
`),
chapter(`
Анализ разговора без приписывания мотивов
Возьмите короткую последовательность реплик. Сначала установите, какого ответа можно было ожидать после первого хода. Затем посмотрите, как собеседник обращается с паузой, изменением темы или неполной фразой. Особенно ценна следующая реплика. Она показывает, какое понимание участник сделал видимым в разговоре. Запись паузы сообщает о длительности, но знание скрытого намерения требует более сильного основания.
She refused to discuss it приписывает реплике функцию отказа. She asked to return to it after work фиксирует просьбу об отсрочке. Последующие действия могут усилить или ослабить первое прочтение.
Фрагмент “A — Are you coming tonight? B — My train gets in at ten. A — So I’ll keep a seat until then? B — Please do.” Проследите, как меняется интерпретация второго хода после последнего.
The train time initially allows at least two readings, a reason for declining or a warning of late arrival. A treats it as a delay by offering to keep a seat. B’s acceptance supports that reading without guaranteeing eventual attendance.
Ожидаемая пара ходов@An invitation makes acceptance or refusal a relevant ___ [*response/opening].@Приглашение создаёт ожидание ответа.
Уточняющая вставка@“What time?” before accepting requests ___ [*clarification/termination].@Сначала устраняется пробел.
Непрямой ответ@“I’m working late” after an invitation may imply a ___ [*refusal/confirmed booking].@Контекст допускает косвенный отказ.
Эллиптическое согласие@“I can drive.” “So can I.” The second speaker also claims to ___ [cook/*drive].@Опущенный глагол восстанавливается из первой реплики.
Неопределённая отсылка@“That again?” requires shared knowledge of the ___ [grammar book/*referent].@That отсылает к общей истории.
Самостоятельная поправка@“Friday — sorry, Thursday” is a ___ [*self-correction/third-party report].@Исправляет сам говорящий.
Проверка услышанного@“Did you say fifteen?” initiates a check on ___ [*hearing/motivation].@Уточняется звуковая форма.
Длина паузы@“(2.0)” marks two seconds in this transcript. It directly encodes ___ [*duration/hostility].@Условное обозначение задаёт время.
Наложение голосов@Speaking simultaneously establishes overlap, not necessarily ___ [simultaneity/*aggression].@Мотив наложения остаётся открытым.
Следующий ход как свидетельство@“Thanks, I accept” treats the prior turn as an ___ [insult/*offer].@Ответ показывает услышанное предложение.
Отсрочка предмета@“Not now, after dinner” proposes a change of ___ [relationship/*timing].@Названо другое время.
Этика транскрипта@Replacing names alone may leave speakers identifiable through ___ [generic punctuation/*unique details].@Редкая деталь может выдать участника.
`),
chapter(`
Редакторские проходы по академическому тексту
Сначала выпишите на полях функцию каждого абзаца. Где впервые появился вывод? Где читатель получил его основание? После правки структуры пройдите по предложениям. Найдите исполнителя, действие и границы оговорок. Сокращайте тяжёлые именные конструкции, когда они прячут действие, но сохраняйте термин, если он связывает абзацы. Последний проход посвятите цифрам, ссылкам, согласованию и чтению вслух.
The committee conducted an evaluation of the plan легко сократить до The committee evaluated the plan. В следующей фразе The evaluation took a month существительное уже нужно, поскольку оно называет ранее описанный процесс.
Отредактируйте “An analysis of 12 files was undertaken by our team. The analysis suggested a possible delay. Therefore all files were late.” Сохраните объём, исполнителя и осторожность. Объясните, почему последнюю фразу нельзя оставить.
Our team analysed twelve files and found signs of a possible delay. The evidence does not establish that every file was late. The original conclusion shifted from a possibility to a universal claim.
Обратный план@Listing each paragraph’s function after drafting creates a ___ [*reverse outline/bibliography].@Восстанавливается структура готового текста.
Преждевременный вывод@If a conclusion lacks support, first check its ___ [typeface/*evidence].@Проблема относится к аргументу.
Отглагольное существительное@“Made an assessment of” can become ___ [*assessed/assembled].@Возвращаем действие глаголу.
Возвращение субъекта@“Costs were checked by Lee” becomes “___ checked costs.” [*Lee/Costs]@Исполнитель назван после by.
Функциональный пассив@To maintain “the manuscript” as topic, start “The manuscript ___ by two readers.” [reviewed/*was reviewed]@Пассив сохраняет предмет в начале.
Неясное this@After three estimates, replace “this” with “this ___” to specify disagreement. [*discrepancy/thing]@Существительное называет нужное отношение.
Смысл запятых@“The files, which were signed, arrived” presents signing as ___ information about the set. [restrictive/*supplementary]@Запятые выделяют добавочную характеристику.
Однородность перечня@“To collect, analyse and ___ data” requires a parallel verb. [reporting/*report]@Три действия имеют одну форму.
Пустая вводная рамка@“Due to the fact that” can usually become ___ [*because/despite].@Сохраняется причинная связь.
Сохранение оговорки@Deleting “possibly” can increase perceived ___ [*certainty/duration].@Правка меняет силу утверждения.
Ритм для слуха@When listeners lose the subject in nested clauses, try ___ sentences. [longer embedded/*shorter linked]@Разгрузка облегчает удержание мысли.
Последняя сверка@Before submission, check every in-text citation against the ___ [word count/*reference list].@Ссылка должна вести к описанию источника.
`),
chapter(`
Защита позиции и ответ на сильное возражение
На защите выясните, оспаривают ли собеседники данные, переход к объяснению или рекомендацию. Восстановите наиболее сильную разумную версию возражения. Скажите, какую его часть принимаете, и измените собственный тезис там, где это необходимо. Если вопрос содержит ложную предпосылку, сначала исправьте её. Завершите ответ указанием на наблюдение, способное изменить вашу позицию. Так у слушателя появляется способ проверить спор.
Our results show no benefit может звучать как вывод о самом явлении. We did not detect a benefit with this measure позволяет признать предел метода без отказа от наблюдения. Дальше стоит назвать, какие изменения показатель мог пропустить.
Возражение “You excluded weekend users. Why do you claim to speak for everyone?” Данные “Weekday survey, 120 replies, 84 prefer later closing.” Уточните границу, ответьте числом и предложите проверку.
The survey cannot represent weekend users. My claim is narrower. Of the 120 weekday respondents, 84 preferred later closing. I would survey weekend users separately before recommending a schedule for the entire week.
Определение предмета спора@“Your figures are right, but your inference fails.” The challenge concerns ___ [arithmetic/*reasoning].@Цифры приняты, вывод оспорен.
Уточнение многозначности@“By access, do you mean price or distance?” clarifies a ___ [*definition/sample size].@Уточняется понятие.
Восстановление возражения@A fair restatement preserves the opponent’s ___ [*strongest relevant point/weakest wording].@Отвечаем на содержательную трудность.
Ложная предпосылка@“Why did you discard the interviews?” If all were retained, first ___ the premise. [accept/*correct]@События не было.
Точная уступка@“I accept the sampling concern” concedes ___ [*one limitation/the whole thesis].@Уступка имеет явный предмет.
Сужение тезиса@Moving from “all users” to “respondents” narrows the ___ [number already surveyed/*population claimed].@Собранные данные остались прежними.
Источник спорной оценки@“According to the reviewer” assigns the judgement to ___ [the author/*the reviewer].@Показан источник критики.
Разрыв между фактом и мерой@Agreement on data need not imply agreement on ___ [*policy/the same data].@Решение включает ценностный выбор.
Неизвестный ответ@With no subgroup data, the subgroup effect is ___ [*undetermined/zero].@Невозможность оценки не даёт ноль.
Проверяемая смена позиции@“I would revise my view if…” introduces a ___ [*condition for revision/refusal to engage].@Названо возможное основание пересмотра.
Реакция на поправку@A verified calculation error calls for ___ [concealment/*correction].@Подтверждённая ошибка требует исправления.
Письмо после защиты@To document a revised answer, identify the changed claim and its ___ [applause/*basis].@Основание позволяет проверить исправление.
`),
chapter(`
Исследовательская статья и ответ рецензенту
Проследите судьбу одного ключевого тезиса от заголовка до заключения. Укажите его источник, способ получения данных, альтернативное объяснение и предел применимости. В эмпирической статье сверяйте вопрос, метод, результат и обсуждение. У других жанров может быть иная композиция. В ответе рецензенту разделите его замечание, собственную позицию, точную правку и место в новой версии. Если просьба невыполнима, объясните причину и пересмотрите силу вывода.
We have addressed this concern требует от рецензента самостоятельно искать изменение. We now restrict the claim to surveyed users in the abstract and on page 6 называет и правку, и её место. Такая запись оставляет проверяемый след редакции.
Учебная рукопись “Abstract — Remote work improves retention. Data — one firm, 60 volunteers, plans to stay reported once. Reviewer — You did not observe actual retention.” Перепишите тезис и подготовьте ответ с местом правки и планом следующего исследования.
Revised claim. We examined intentions to stay among sixty volunteers at one firm. Response. We agree that stated intentions cannot establish actual retention. We have revised the abstract and the opening paragraph of the discussion accordingly. A follow-up study could compare these responses with subsequent employment records.
Предел заголовка@A study of one firm should signal its ___ [*setting/universal reach].@Место ограничивает перенос вывода.
Согласование аннотации@If the paper measures intentions, the abstract should report ___ [observed behaviour/*intentions].@Нужен тот же показатель.
Исследовательский пробел@An unanswered question in the reviewed studies helps motivate the ___ [page numbering/*research question].@От пробела переходим к вопросу.
Прозрачность отбора@Eligibility and recruitment belong in the account of ___ [acknowledgements only/*methods].@Отбор определяет получение данных.
Раздел результата@“Forty of sixty replied” reports a ___ [*finding/mechanism].@Зафиксировано наблюдаемое число.
Функция обсуждения@“One explanation is…” introduces ___ [*interpretation/raw observation].@Предлагается механизм.
Аудит утверждения@To audit a numerical claim, trace it to the relevant ___ [*calculation/adjective].@Сверяем исходные величины и расчёт.
Новый анализ после замечания@An analysis devised after review should not be labelled ___ [exploratory/*prespecified].@Решение возникло после исходного плана.
Ответ по пунктам@Separate concerns from a reviewer deserve ___ [*individual responses/a single blanket defence].@Каждый вопрос получает свой ответ.
Локализация изменения@“Page 6, paragraph 2” specifies the revision’s ___ [motivation/*location].@Указано место правки.
Мотивированный отказ@If requested data were never collected, explain the gap and ___ [invent values/*qualify the claim].@Недостающие данные ограничивают вывод.
Проверка финальной версии@After revising the conclusion, check the abstract for ___ [*consistency/extra certainty].@Части текста должны согласовываться.
`)
  ];
})();
