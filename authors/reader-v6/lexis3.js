// Original teaching cases. Every data set, quoted speaker and named study in the exercises is fictional.
// A star in the editable source marks the correct option. The learner sees both options without the star.
const lexis3 = (() => {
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
// C1. Chapters correspond to course indexes 27 to 31.
chapter(`
Как назвать предел уверенности
У оговорки есть предмет. In this sample ограничивает круг людей, under these conditions — обстоятельства, to a limited extent — степень проявления. Обратите внимание на место оговорки. Only in winter и in winter only сокращают период, тогда как only three participants ограничивает количество. Различайте suggest, indicate и establish по тому, насколько решительно вы готовы связывать свидетельство с выводом.
The evidence is limited характеризует объём или качество опоры. The effect is limited характеризует само действие фактора. Из скудности материала нельзя вывести малый размер эффекта.
Учебные данные “Nine evening students revised one paragraph after written feedback. No comparison group.” Сформулируйте наблюдение для руководителя и осторожную интерпретацию для статьи. Не приписывайте обратной связи установленный эффект.
All nine students in the evening group revised a paragraph after receiving comments. In this sample, written feedback may have encouraged revision. In the absence of a comparison group, its contribution remains uncertain.
Пределы выборки@We sampled one class. Our conclusion is confined ___ that class. [*to/at]@Confined to задаёт границу применения.
Условия применимости@The effect appears only ___ controlled conditions. [*under/beneath]@Оборот under controlled conditions вводит обстоятельства.
Частичный ответ@The account explains some but not all variation. It succeeds ___ [in full/*to some extent].@To some extent выражает неполноту.
С осторожностью@The estimates are unstable and should be treated ___ caution. [by/*with]@Treat with caution означает использовать осмотрительно.
Сопутствующее ограничение к тезису@Our claim is subject ___ an important qualification. [for/*to]@Subject to вводит условие или ограничение.
Предел периода@Our records cover one term. We cannot extrapolate ___ it. [*beyond/throughout]@Beyond указывает выход за рамки.
Отсутствие основания@We have no grounds ___ assuming that all sites agree. [of/*for]@Grounds for doing обозначает основания действия.
Невозможность исключить@A recording error remains plausible. We cannot ___ it out. [settle/*rule]@Rule out значит исключить возможность.
Предварительность@The estimate awaits verification and remains ___ [*provisional/definitive].@Provisional допускает пересмотр.
Указание на связь@A consistent pattern is indicative ___ a link. [*of/for]@Indicative of вводит предполагаемый признак.
Поддержка гипотезы@These observations lend ___ to the hypothesis. [*support/permission]@Lend support to значит подкреплять.
Угроза обобщению@One site is too narrow a basis for a sweeping ___ [exception/*generalisation].@Sweeping generalisation переносит вывод слишком широко.
Бытовой эквивалент@“As far as I can tell” marks the limits of ___ [*personal knowledge/universal consent].@Говорящий ограничивает вывод своими сведениями.
Уровень уверенности@I am reluctant to draw a ___ conclusion while the figures conflict. [preliminary/*firm]@Firm conclusion предполагает высокую уверенность.
`),
chapter(`
Разрешение, требование и право в деловой лексике
В учебной инструкции прежде всего найдите, у кого остаётся выбор. Be required to вводит обязательное действие, be permitted to — доступную возможность. Be entitled to выделяет право конкретной стороны. После entitled to можно поставить существительное или глагол. Следите за парой allow someone to do и let someone do. При пересказе в письме сохраняйте силу требования независимо от степени вежливости.
You are entitled to request a review даёт возможность потребовать пересмотра. You are entitled to a refund называет сам результат. Просьба о действии и гарантированное получение результата — разные положения текста.
Вымышленные условия “Guests can ask for a copy. Staff must respond in three days. No automatic release.” Напишите пункт правила и короткий ответ гостю. Разделите запрос, обязанность ответить и возможность получить копию.
Guests may request a copy. Staff are required to reply within three days. Thank you for your request. We will respond within three days, although we cannot guarantee release of the document.
Право запросить@Members are entitled ___ a copy on request. [*to/for]@Entitled to сочетается с предметом права.
Необходимость действия@Submission is compulsory. Authors are ___ to submit. [*required/invited]@Required сохраняет обязательность.
Освобождение от требования@Volunteers are exempt ___ the attendance rule. [*from/against]@Exempt from называет исключение.
Разрешение с дополнением@The form allows visitors ___ online. [apply/*to apply]@После allow и лица нужен to.
Разговорное разрешение@They let us ___ the room. [*use/to use]@Let принимает инфинитив без to.
Письменное согласие@Obtain written consent ___ sharing the file. [ahead/*before]@Перед действием уместно before. Ahead потребует of.
Способ соблюдения@Please comply ___ the instructions in the letter. [to/*with]@Управление comply with.
Оставить на усмотрение@Approval is at the committee’s ___ [permission/*discretion].@At someone’s discretion передаёт свободу решения.
Сделать исключение@Can we make an exception ___ this applicant? [to/*for]@Make an exception for выделяет адресата.
Отмена сбора@The organiser removed the fee entirely. It was ___ [deferred/*waived].@Waive отменяет требование, defer откладывает.
Обязанность уведомить@It is your responsibility ___ us of any changes. [*to notify/notifying]@После your responsibility здесь нужен инфинитив.
Запрет на распространение@Staff are prohibited ___ forwarding the attachment. [*from/of]@Prohibit someone from doing.
Срок ответа@A reply is due ___ five working days. [since/*within]@Within задаёт предельный интервал.
Одобрение ещё впереди@The request is pending approval. We are still ___ a decision. [*awaiting/awaiting for]@Await принимает дополнение напрямую.
`),
chapter(`
Чей голос учитывают при распределении ресурсов
Для обсуждения программы используйте глаголы, которые показывают этап решения. Consult residents on a proposal сообщает о сборе мнений, allocate funds to a service — о распределении средств. Earmark money for a purpose выделяет назначение денег. В публичной речи уточните, кто оплачивает меру и кому она помогает. Одно и то же community может скрывать группы с противоположными интересами.
Address residents значит обратиться к жителям. Address residents’ concerns значит заняться их вопросами. Во второй версии объект — проблема. Даже она не гарантирует, что проблему уже удалось устранить.
Дано “A grant of £12,000 is reserved for access. The council is still asking users whether to spend it on transport or evening hours.” Напишите для жителей заголовок и пояснение, сохранив статус решения.
Access grant secured, spending priorities still open. The council has earmarked £12,000 for access and is consulting users on whether to fund transport or longer evening hours.
Получатель средств@The council allocated funds ___ local libraries. [at/*to]@Allocate funds to вводит получателя.
Целевое назначение@The grant is earmarked ___ travel assistance. [*for/about]@Earmark for называет цель.
Предмет консультации@We consulted residents ___ the timetable. [*on/into]@Consult someone on something.
Затронутая сторона@People directly affected by a decision have a ___ in it. [partnership/*stake]@Have a stake in означает личную заинтересованность.
Вызвать обеспокоенность@The proposed cut has ___ concerns about access. [*raised/risen]@Raise принимает прямое дополнение.
Ответ на опасение@Our first task is to ___ residents’ concerns. [*address/address to]@Address a concern употребляется без предлога.
Распределение бремени@Who will ___ the cost of the extension? [bare/*bear]@Bear the cost означает нести расходы.
Источник финансирования@The trial is funded ___ a community grant. [*by/of]@Funded by называет источник.
Выгода для аудитории@A major benefit for evening workers is clear. They stand to ___ from the change. [suffer/*benefit]@Benefit from вводит источник выгоды.
Недостающая сумма@We need £15,000 and have £12,000. The £3,000 gap is a ___ [*shortfall/surplus].@Shortfall — нехватка средств.
Баланс интересов@We must weigh lower fares ___ longer waits. [*against/beyond]@Weigh A against B значит сопоставить последствия.
Общественная поддержка@To gain public ___, explain who benefits. [expense/*support]@Gain support обозначает получение поддержки.
Открытый вопрос@The choice is still up ___ discussion. [with/*for]@Up for discussion обозначает возможность обсуждения.
Подотчётность органа@The board is accountable ___ residents for its decisions. [of/*to]@Accountable to обозначает адресата, for — предмет.
`),
chapter(`
Привязанность, отдаление и попытка сблизиться
Выбирайте выражение по тому, сколько вы готовы сказать о близости и причине перемены. Be fond of передаёт тёплое отношение, feel close to — ощущение близости. В drift apart дистанция растёт постепенно, fall out чаще указывает на ссору. Если вы говорите с общим знакомым, достаточно описать частоту контакта. В личном сообщении можно назвать своё чувство и оставить место для иной версии событий.
I miss you говорит о вашем переживании. You’ve been neglecting me приписывает другому человеку недостаток внимания. Даже если повод общий, вторая реплика может потребовать от собеседника оправданий.
После переезда друг пишет всё реже. Открытого конфликта не было. Объясните это общему знакомому одной фразой. Затем напишите другу тёплое приглашение без требования объясниться.
We’ve seen less of each other since the move. I miss our long walks and would love to catch up. Would you be up for a call this weekend?
Тёплое отношение@I’ve always been fond ___ your sister. [*of/for]@Fond of обозначает симпатию.
Ощущение близости@I still feel close ___ him. [with/*to]@Feel close to указывает на близкого человека.
Постепенное отдаление@We never argued. Over the years we simply ___ apart. [split up/*drifted]@Drift apart передаёт постепенность.
Причина ссоры@We fell out ___ money and stopped speaking. [*over/for]@Fall out over вводит предмет ссоры.
Помириться@After the argument, we made ___ and went for a walk. [off/*up]@Make up означает помириться.
Не замечать чужих усилий@I assumed you would always help. I took you for ___ [*granted/certain].@Take for granted передаёт привычку считать данностью.
Положиться на человека@You can count ___ me if things get difficult. [*on/with]@Count on someone означает рассчитывать на помощь.
Принять в доверие@I confided ___ a friend about the move. [at/*in]@Confide in вводит доверенное лицо.
Потерять связь@We lost ___ after university and exchanged no news. [heart/*touch]@Lose touch обозначает прекращение контакта.
Наверстать упущенное@Let’s catch ___ over coffee and exchange news. [*up/out]@Catch up передаёт разговор после перерыва.
Возобновить контакт@I’d like to get back ___ touch. [*in/at]@Get back in touch означает снова связаться.
Взаимное чувство@The affection goes both ways. It’s ___ [one-sided/*mutual].@Mutual называет взаимность.
Неловкость между друзьями@There was a long, uncomfortable silence. Things felt ___ [*awkward/effortless].@Awkward выражает социальную неловкость.
Свобода принять приглашение@Would you be ___ for a walk sometime? [ahead/*up]@Be up for — мягкое разговорное приглашение.
`),
chapter(`
Глаголы для синтеза научных позиций
Стройте фразу вокруг отношения между источниками. Converge on называет общий вывод, diverge over — предмет расхождения, build on — отправную точку дальнейшего исследования. Если новая работа меняет границы старого тезиса, выберите qualify. Если возражение касается только метода, назовите метод прямо. Глагол refute требует более сильного основания, чем challenge. Это различие помогает сохранять пропорцию между критикой и доказательством.
The study extends the account добавляет область применения или деталь. The study calls the account into question заставляет сомневаться в исходном объяснении. Новые данные сами по себе допускают оба хода.
Учебные тезисы “Ives — trust matters in small teams. Ali — trust matters in large teams too. Hart — existing surveys measure familiarity rather than trust.” Напишите синтез. Отделите расширение от методического возражения.
Ali extends Ives’s account to large teams. The studies converge on the importance of trust. Hart calls the survey measure into question, arguing that it captures familiarity. This objection concerns how trust is measured.
Сходство итогов@The accounts converge ___ a single explanation. [at/*on]@Converge on называет общий итог.
Разногласие о механизме@The authors agree on timing but ___ over the mechanism. [*diverge/coincide]@Diverge фиксирует расхождение.
Развитие исходной идеи@Our framework builds ___ earlier work on trust. [to/*on]@Build on опирается на предшествующую работу.
Расширение области@The model now covers hospitals too. We ___ its scope. [narrow/*extend]@Extend the scope добавляет область.
Введение поправки@The exception does not overturn the claim but does ___ it. [*qualify/endorse unconditionally]@Qualify вносит ограничение.
Совместимость результатов@These dates are consistent ___ the records in both archives. [*with/to]@Consistent with означает отсутствие противоречия.
Напряжение между выводами@The finding sits uneasily ___ the earlier conclusion. [against/*with]@Sit uneasily with выражает смысловое напряжение.
Сомнение в основе@The new evidence calls that assumption ___ question. [out of/*into]@Call into question ставит под сомнение.
Отталкиваться от теории@The paper draws ___ two theories of motivation. [*on/through]@Draw on означает использовать как ресурс.
Работа с пробелом@The review identifies a gap ___ the literature. [*in/across]@Gap in указывает, где недостаёт знания.
Частичное пересечение@The explanations overlap ___ part. [*in/on]@In part ограничивает совпадение.
Согласование расхождений@Can we reconcile the interview accounts ___ the survey data? [against/*with]@Reconcile A with B значит найти согласованное объяснение.
Вывод из совокупности@Taken ___, the results support a narrower claim. [besides/*together]@Taken together вводит совместную интерпретацию.
Отграничение опровержения@An unanswered objection may ___ a theory without disproving it. [*challenge/refute]@Challenge оспаривает, refute предполагает опровержение.
`),
// C2
chapter(`
Необходимое, достаточное и желательное
В требованиях ищите слова, указывающие направление зависимости. A prerequisite for admission — условие, без которого приём невозможен. Sufficient for admission означает, что большего для приёма не требуется. Desirable добавляет предпочтение и само по себе не закрывает доступ. В длинной фразе проверьте, о каком результате речь. Доступ к отбору и получение места имеют разные условия даже в одном объявлении.
A portfolio is required to apply делает портфолио условием подачи. A portfolio is sufficient to apply говорит, что для подачи хватает портфолио. Ни одна редакция пока не обещает зачисления.
Вымышленная программа “Applicants need a portfolio. A reference is optional. Every shortlisted applicant gets an interview. Only five places.” Объясните кандидату, что обязательно и что гарантирует интервью.
A portfolio is a prerequisite for applying. A reference is optional. Being shortlisted guarantees an interview, but it does not guarantee one of the five places.
Условие допуска@A pass is a prerequisite ___ entry. [*for/at]@Prerequisite for указывает результат.
Достаточность для возобновления рассмотрения@The evidence alone is sufficient ___ reopen the inquiry. [for/*to]@Sufficient to перед инфинитивом.
Нехватка основания@A complaint alone does not suffice ___ establish fault. [*to/on]@Suffice to означает быть достаточным для действия.
Зависимость от решения@The offer is contingent ___ final approval. [*on/for]@Contingent on делает одобрение условием.
Обязательная составляющая@Valid identification is indispensable ___ the process. [at/*to]@Indispensable to значит незаменимый для процесса.
Критерии отбора@Applicants must ___ all three criteria. [fit to/*meet]@Meet criteria означает соответствовать критериям.
Желательная квалификация@No applicant is excluded for lacking French. It is desirable, not ___ [optional/*mandatory].@Mandatory исключило бы свободу выбора.
Доступность участия@Residents aged 18 or over are eligible ___ apply. [*to/for]@Eligible to do указывает доступное действие.
Препятствие для допуска@A late filing disqualifies applicants ___ competing. [*from/against]@Disqualify from исключает участие.
Гарантия результата@To stress the lack of a guarantee, write “Selection is by no means ___.” [*assured/impossible]@By no means assured снимает гарантию.
Самостоятельное основание@The certificate is enough on its ___ [*own/self].@On its own указывает независимую достаточность.
Совокупность условий@Neither measure works alone. They work ___ combination. [on/*in]@In combination описывает совместный эффект.
Ключевая зависимость@The decision hinges ___ one disputed definition. [for/*on]@Hinge on значит решающим образом зависеть.
Различение следствия и совпадения@If X logically guarantees Y, X ___ Y. [merely accompanies/*entails]@Entail выражает логическое следование.
`),
chapter(`
Когда общая лексика расходится по странам
На международной встрече согласуйте само действие, если термин допускает разные региональные прочтения. В британском парламентском контексте table a motion может означать внесение предложения. В американской практике глагол может означать откладывание обсуждения. Эти ориентиры требуют проверки по ситуации и правилам конкретного органа. Для протокола подберите однозначный глагол и укажите дату следующего шага.
Let’s table this звучит кратко, но оставляет выбор между внесением и отсрочкой. Let’s postpone the discussion until Friday фиксирует намерение независимо от варианта английского.
На встрече в Лондоне и Бостоне прозвучало “We’ll table the budget motion on Monday.” Напишите вопрос секретарю и две версии протокола на случай каждого из ответов.
Do you mean that we will introduce the motion on Monday or defer discussion at Monday’s meeting? Version A. The committee will formally introduce the budget motion on Monday. Version B. On Monday the committee will postpone discussion of the budget motion.
Внести вопрос на рассмотрение@In the British sense of introducing a motion, to table it means to ___ [*put it forward/put it off].@Put forward прямо передаёт внесение.
Отложить обсуждение@In the US sense of setting a matter aside, the committee ___ discussion. [*deferred/opened]@Defer называет отсрочку.
Традиционная английская школа@In England, a public school such as Eton is ___ [*fee-paying/state-funded].@В этом английском контексте школа частная.
Школа в США@In US usage, a public school is normally funded by ___ [private tuition alone/*public funds].@Американское значение указывает на публичное финансирование.
Пешеходная часть улицы@A London sign says “Keep to the pavement.” A US pedestrian would use the ___ [*sidewalk/freeway].@Британский pavement здесь означает тротуар.
Этаж у входа@At street level, a UK lift typically labels the entrance floor ___ [*ground floor/first floor].@В британской системе обычно ground floor.
Адресная строка@On a US mailing form, enter the postal code in the ___ field. [sort code/*ZIP code]@ZIP code — почтовый индекс США.
Учебная отметка@The British tutor gave my essay a mark. In US classroom language, a ___ [credit hour/*grade] would be expected here.@Mark в оценивании соответствует grade.
Отпуск в поездке@The US phrase “on vacation” usually corresponds to British “on ___”. [vacancy/*holiday]@Vacancy означает свободное место.
Двухнедельный срок@The British editor allowed a fortnight, meaning ___ [*two weeks/four nights].@Fortnight равен двум неделям.
Транспортный билет@At a British ticket office, “a return” normally covers ___ [*both directions/one direction only].@A return соответствует round trip.
Расписание в британской и американской речи@A US train schedule corresponds to a British train ___ [agenda/*timetable].@Timetable уместно для регулярного расписания.
Контекст слова scheme@In a UK “pension scheme”, scheme means a ___ [deception/*plan].@В устойчивом сочетании значение нейтральное.
Снятие двусмысленности даты@To avoid day–month confusion, write ___ [04-05/*4 May].@Слово вместо номера месяца снимает двусмысленность.
`),
chapter(`
Как назвать черту и выдать свою оценку
При описании персонажа разделите наблюдение, оценку поступка и отношение рассказчика. Thrifty обычно хвалит умение беречь средства. Frugal подчёркивает умеренность расходов, а stingy осуждает нежелание делиться или платить. Оттенки меняются в зависимости от адресата и контекста. Для проверки замените прилагательное наблюдаемым действием. Посмотрите, какая часть оценки исчезла и кому в тексте она принадлежала.
She was economical with her words допускает похвалу лаконичности. She was evasive намекает, что она уклонялась от ответа. Короткая реплика совместима с обоими прочтениями, поэтому ищите опору в самом вопросе.
Героиня оплатила поездку команды автобусом вместо такси и вернула остаток средств. Передайте этот поступок через восхищение, раздражение и нейтральное описание. Сохраните одни и те же события.
The treasurer admired her thrift in choosing the bus and returning the balance. A colleague called her stingy for making everyone travel by bus and handing back the savings. She paid for bus tickets rather than taxis and returned the remaining money.
Похвала бережливости@The family praised her for being ___ with a small income. [*thrifty/miserly]@Thrifty здесь передаёт одобрение.
Упрёк в скупости@He refused even a small tip, and the waiter called him ___ [*stingy/generous].@Stingy передаёт упрёк.
Экономный образ жизни@Her modest meals and low spending reflected a ___ lifestyle. [lavish/*frugal]@Frugal сочетается с умеренными расходами.
Настойчивость с уважением@The award celebrated her ___ in overcoming repeated setbacks. [*perseverance/meddling]@Perseverance называет ценимую стойкость.
Упрямство как недостаток@We criticised his refusal to reconsider as sheer ___ [open-mindedness/*obstinacy].@Obstinacy подчёркивает нежелание уступить.
Тактичная сдержанность@She handled a private matter with admirable ___ [*discretion/indiscretion].@Discretion передаёт осмотрительность.
Праздное любопытство@“Stop prying into my mail. You’re being ___.” [considerate/*nosy]@Nosy осуждает вмешательство.
Положительная прямота@I welcome your honesty. Thank you for being so ___ [devious/*forthright].@Forthright подчёркивает открытость.
Резкость без смягчения@Her reply was so ___ that it sounded almost rude. [tactful/*blunt]@Blunt допускает отсутствие такта.
Властность в критике@He dictated every detail. His colleagues found him ___ [consultative/*overbearing].@Overbearing описывает давление на людей.
Сдерживание оценки@“He kept the receipt” is more ___ than “He was petty.” [*descriptive/judgemental]@Описан проверяемый поступок.
Навязанный оттенок@“Even she understood” may convey ___ about her ability. [neutral certainty/*low expectations]@Even выделяет неожиданность.
Значение контекста@“A charming disaster” combines praise with a ___ noun. [*negative/celebratory]@Disaster создаёт оценочный контраст.
Приписанная характеристика@“Her rivals called her ruthless” locates the judgement with ___ [*her rivals/the reader].@Called позволяет назвать оценивающую сторону.
`),
chapter(`
Термин в другой дисциплине
На междисциплинарном семинаре проверьте, какую работу выполняет знакомое слово. Significant в статистическом сообщении обычно отсылает к формальной проверке. В записке для руководителя это же слово могут понять как «существенный для решения». Positive иногда указывает на направление связи, а не на желательность итога. Назовите измеряемую величину и единицу, прежде чем оценивать практический смысл.
A positive association between delays and complaints означает совместный рост показателей. A positive outcome for passengers даёт оценку с точки зрения пассажиров. Первое сочетание вполне может описывать вредное изменение.
Результат вымышленного исследования “The change was statistically significant. Average waiting time fell by four seconds. The service target was a fall of two minutes.” Объясните руководителю, что установлено и чего не достигли.
The study reports a statistically significant reduction in waiting time. The average saving was four seconds, well below the two-minute target. Statistical significance does not tell us whether passengers noticed the change.
Практическая величина@To assess the magnitude of the change, ask for the effect ___ [*size/title].@Effect size относится к величине различия.
Важность для решения@A difference can be statistically significant yet of little practical ___ [sign/*importance].@Practical importance — значимость для действия.
Положительная связь@A positive association between costs and delays means they tend to rise ___ [*together/in opposite directions].@Positive описывает направление.
Контрольная группа@In an experiment, the control group provides a basis for ___ [*comparison/administration].@Control здесь задаёт сопоставление.
Популяция в исследовании@In survey methods, the population can mean the entire target ___ [*group/random subsample].@Совокупность задаётся вопросом исследования.
Предвзятость измерения@A scale that always adds two grams introduces systematic ___ [*bias/randomness].@Bias обозначает направленное смещение.
Валидность интерпретации@Whether scores support their intended interpretation is a question of ___ [availability/*validity].@Validity относится к обоснованности использования показателя.
Повторяемость оценок@Agreement between independent raters concerns inter-rater ___ [availability/*reliability].@Inter-rater reliability относится к согласованности оценок.
Объяснение через механизм@In this discussion, “mechanism” means the process ___ which an effect occurs. [against/*by]@By which вводит способ действия.
Модель как представление@An economic model is a simplified ___ of a system. [*representation/measurement error]@Model здесь обозначает представление.
Субъект предложения@In “The committee voted”, the grammatical subject is ___ [voted/*the committee].@Subject в синтаксисе — подлежащее.
Выборка текстов@A corpus of editorials is a collection of ___ [people/*texts].@В лингвистике корпус объединяет образцы речи или письма.
Ложный друг actual@The actual cost is the ___ cost, as opposed to the estimate. [*real/topical]@Actual указывает на фактическую величину.
Ложный друг evidence@“We need more evidence” asks for stronger ___ [self-evidence/*supporting material].@Evidence — сведения, на которых основан вывод.
`),
chapter(`
Забота о близком без давления
Восстановление контакта часто начинается с выбора глагола. Check in on someone может прозвучать как забота. Check up on someone способно создать впечатление проверки или контроля. Учитывайте историю разговора, частоту сообщений и возможность отказаться. Если собеседник назвал границу, покажите, какое собственное действие вы измените. В английском для этого достаточно короткой фразы с I’ll.
Let me know when you’re ready передаёт инициативу собеседнику. Let me know by six задаёт срок. Он может быть нужен для общего решения, но тогда объясните причину и предусмотрите вариант без ответа.
После спора партнёр пишет “I need a quiet evening. Please don’t call.” Ответьте с уважением к просьбе. Затем отдельно решите практический вопрос о билетах, срок возврата которых истекает сегодня. Не требуйте продолжать спор.
I hear you. I won’t call tonight. We can talk when you’re ready. One practical detail about my ticket. The refund window closes tonight, so I’ll return mine unless I hear otherwise. There’s no need to reply.
Пространство для паузы@She asked to be alone. I’ll give her some ___ [pressure/*space].@Give someone space допускает дистанцию.
Узнать о самочувствии@I just wanted to check in ___ you after the move. [*on/at]@Check in on someone может выражать участие.
Давление ради ответа@I regret pressing you ___ an answer. [*for/through]@Press someone for something значит добиваться ответа.
Соблюдение границ@You asked me not to call. I’ll ___ that boundary. [cross/*respect]@Respect a boundary сохраняет договорённость.
Открытая возможность@If you feel ___ talking, I’m here. [*like/to]@Feel like принимает форму на -ing.
Отсутствие срочности@There’s no rush. Take your ___ [turn/*time].@Take your time позволяет не спешить.
Выбор вида помощи@Would you like advice, or would you rather I just ___? [insisted/*listened]@Listen противопоставлено совету.
Признание воздействия@I can see how my questions came ___ as intrusive. [*across/between]@Come across as описывает восприятие.
Уступить инициативу@I’ll leave it ___ you to decide when we talk. [by/*to]@Leave it to someone передаёт решение.
Приостановить обсуждение@Let’s put this conversation ___ hold until tomorrow. [for/*on]@Put on hold задаёт временную паузу.
Примирительный шаг@I’d like to make ___ for interrupting you. [*amends/demands]@Make amends for — загладить поступок.
Поднять сложный вопрос@Is now a good time to bring ___ the rent issue? [over/*up]@Bring up означает затронуть тему.
Отступить от давления@I’ll ___ off and let you decide. [*back/press]@Back off значит прекратить давление.
Уточнить без обвинений@I may have read too much ___ your silence. [*into/against]@Read too much into означает переинтерпретацию.
`),
chapter(`
Действие, исполнитель и длина фразы
Английские существительные на -tion, -ment и -al часто сохраняют действие внутри названия процесса. При правке найдите, кто совершил действие, и проверьте, есть ли для него простой глагол. Следите за управлением после замены. A discussion of the proposal превращается в discuss the proposal. Если источник оставил деятеля неизвестным, можно сократить фразу и сохранить пассив. Удачная правка уменьшает объём без выдуманных подробностей.
A review of the files was carried out by staff легко сжать до Staff reviewed the files. A review of the files was carried out без by staff допускает The files were reviewed. Назвать проверяющего во второй версии пока нельзя.
Сократите “An investigation into delays was conducted by our unit. A decision was made to revise the form. Implementation of the revision will take place in June.” Не приписывайте решение и исполнение отделу без оснований.
Our unit investigated the delays. A decision was made to revise the form. The revised form will be introduced in June.
Провести расследование@“Conduct an investigation into the delay” becomes “___ the delay.” [Investigate into/*Investigate]@Investigate принимает прямое дополнение.
Обсудить предложение@“Hold a discussion about costs” becomes “___ costs.” [*Discuss/Discuss about]@После discuss не требуется about.
Обратиться с просьбой@“Make a request for access” becomes “___ access.” [Request for/*Request]@Глагол request управляет дополнением напрямую.
Разъяснить причину@“Provide an explanation of the gap” becomes “___ the gap.” [*Explain/Explain about]@В этой фразе достаточно explain.
Дать ответ адресату@“Give Kim a reply” becomes “___ Kim.” [*Reply to/Reply]@Reply to указывает адресата.
Принять решение о мере@“Make a decision to wait” becomes “Decide ___ wait.” [for/*to]@Decide to вводит действие.
Допустить участие@“Give guests permission to speak” becomes “Allow guests ___.” [speak/*to speak]@Allow someone to do.
Внести вклад@“Make a contribution to the debate” becomes “Contribute ___ the debate.” [*to/for]@Contribute to сохраняет предлог.
Глагол отказа вместо существительного@“Issue a rejection of the offer” becomes “___ the offer.” [Reject from/*Reject]@Reject принимает объект напрямую.
Зависимость в глагольной форме@“Show a dependence on grants” becomes “Depend ___ grants.” [*on/of]@Depend on передаёт зависимость.
Возражение как действие@“Raise an objection to the fee” becomes “Object ___ the fee.” [*to/against]@Object to употребляется с существительным.
Сжатие без нового деятеля@“A review was undertaken.” With no named reviewer, write “The matter ___.” [reviewed itself/*was reviewed]@Пассив позволяет не домыслить автора.
Именная связка абзаца@“We evaluated the scheme. The ___ took a month.” [evaluate/*evaluation]@Существительное подхватывает уже известный процесс.
Действие вместо пустого оборота@“The change will come into effect in May” means “The change will ___ in May.” [*take effect/take affect]@Take effect означает вступление в действие.
`),
chapter(`
Оттенки согласия на публичной защите
Полезно иметь несколько способов ограничить уступку. I take your point показывает, что вы поняли довод. I concede that позволяет принять конкретное утверждение, особенно после спора. I would reserve judgement on оставляет оценку открытой. В ответе на серию вопросов сначала назовите предмет согласия. Затем введите границу с помощью where we differ или that does not necessarily mean. Это помогает аудитории удержать линию аргумента.
I accept your figures признаёт числа. I accept your interpretation of the figures принимает также объяснение. Вторая уступка существенно шире первой, даже если на слух их различают несколько слов.
Оппонент “Your follow-up was short, so the intervention was worthless.” Данные “Six weeks of follow-up. Short-term gain recorded. Long-term impact unknown.” Признайте ограничение, оспорьте переход и отложите вывод о долгом сроке.
I concede that six weeks is a short follow-up. It does not follow that the intervention was worthless. We observed a short-term gain. I would reserve judgement on its longer-term value.
Принять довод к сведению@I ___ your point about timing, though I read the results differently. [undertake/*take]@Take your point признаёт вес замечания.
Признать конкретный недостаток@I concede ___ the sample was small. [*that/to]@Concede that вводит принимаемое суждение.
Временно отложить оценку@I would reserve judgement ___ the wider implications. [*on/into]@Reserve judgement on оставляет вопрос открытым.
Развести два тезиса@I draw a distinction ___ cost and value. [within/*between]@Distinction between A and B разделяет понятия.
Вступить в аргументированный спор@I take issue ___ your reading of the second study. [*with/against]@Take issue with вводит предмет возражения.
Не исключать возможность@A delayed effect is still possible. I would not ___ it out. [*rule/roll]@Not rule out сохраняет вариант.
Граница согласия@I agree ___ to a point, but the evidence stops there. [*up/along]@Up to a point обозначает частичное согласие.
Логический переход@It does not ___ that the whole programme failed. [*follow/continue]@It does not follow отрицает обязательность вывода.
Предмет сомнения@I have reservations ___ the second assumption. [onto/*about]@Reservations about означает сомнения.
Уточнение исходного тезиса@Let me ___ my claim more precisely. [tell/*state]@State a claim значит сформулировать тезис.
Справедливость замечания@That is a fair ___, and the revision should address it. [permission/*criticism]@Fair criticism — обоснованное замечание.
Сохранение исходной позиции@The new evidence supports our view. We stand ___ our conclusion. [*by/over]@Stand by означает продолжать отстаивать.
Изменение мнения@The new figures led directly to my revision. In ___ of them, I have revised my estimate. [spite/*light]@In light of вводит новые обстоятельства.
Непреодолённое расхождение@We have reached agreement on cost but remain ___ odds over timing. [on/*at]@At odds over указывает сохранившийся спор.
`),
chapter(`
Словарь исследователя и точность определения
У термина в собственном исследовании должно быть рабочее определение. Запишите его по-английски, подберите характерное сочетание, близкое понятие и пограничный пример. Проверьте, не меняется ли значение от введения к таблицам. В устном ответе сначала объясните действие обычными словами, затем назовите термин. Если дисциплина использует слово иначе, обозначьте локальную договорённость фразой as used here.
Attendance records presence называет посещаемость. Retention, as used here, means returning for another term задаёт сохранение участия между периодами. Человек может регулярно приходить осенью и не вернуться зимой. Такой случай проверяет полезность двух отдельных понятий.
Исходные данные “Forty people enrolled, 30 attended at least once, 20 enrolled again the next term.” Дайте три английских определения, посчитайте долю вернувшихся среди первоначально записавшихся и объясните показатель одному из участников.
Enrolment means signing up. Attendance means taking part in at least one session. We define retention as enrolling again the following term. Twenty of the forty original members enrolled again, a retention rate of 50%. In everyday terms, half the original group signed up for another term.
Отнесение термина к явлению@In this report, engagement refers ___ active participation. [*to/for]@Refer to связывает термин с явлением.
Определение через критерий@We define completion ___ submission of the final paper. [for/*as]@Define X as Y задаёт явное определение.
Рамка собственного исследования@For the ___ of this study, a visit lasts at least ten minutes. [deliberations/*purposes]@For the purposes of ограничивает действие определения.
Отличие от близкого понятия@Retention is distinct ___ initial enrolment. [*from/than]@Distinct from показывает различие.
Разведение близких терминов@We distinguish ___ intention and actual return. [*between/against]@Distinguish between разделяет категории.
Смысловая несовместимость@The terms differ in meaning and cannot be used ___ [*interchangeably/independently].@Interchangeably обозначает взаимозаменяемость.
Термин как общее название@“Participation” is an umbrella ___ for several activities. [*term/condition]@Umbrella term объединяет частные явления.
Подразделение на виды@We classify sessions ___ compulsory or optional. [to/*as]@Classify as присваивает категорию.
Операционализация переменной@We operationalised persistence ___ the number of return visits. [into/*as]@Operationalise as связывает идею с показателем.
Применение критерия@This definition applies ___ both groups. [*to/for]@Apply to указывает область действия.
Пограничный пример@A visit lasting exactly ten minutes is included under “___ ten minutes”. [*at least/more than]@At least включает саму границу.
Исключение из показателя@We excluded duplicate records ___ the calculation. [off/*from]@Exclude from обозначает источник исключения.
Термин на обычном языке@To explain the measure without jargon, begin “In ___ terms…” [technical/*plain]@In plain terms вводит доступное объяснение.
Последовательность употребления@A term defined one way and used the same way throughout is used ___ [loosely/*consistently].@Consistently обозначает единообразие.
`)
  ];
})();
