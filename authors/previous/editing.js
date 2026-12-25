// Each row contains a brief, three selectable sentences and one local revision.
// The answer index is zero-based. All examples are original, fictional texts.
const editing = [
  // B1
  [
    "Знакомство с командой",
    "Перед встречей вы пишете, чем обычно занимаетесь. Где смешались две конструкции с разными глаголами?",
    ["I’m the new contracts manager.", "I am review the terms with our lawyers.", "The director signs each contract."],
    1,
    "I review the terms with our lawyers.",
    "В первой фразе am связывает вас с должностью. Во второй действие уже выражено глаголом review. Для обычной обязанности достаточно I review. Форма I am reviewing описывала бы работу в процессе."
  ],
  [
    "Запись в приёмной",
    "Вы звоните уточнить время приёма. Какой прямой вопрос требует другого порядка слов?",
    ["Is my appointment still on Friday?", "Do I need to bring my passport?", "What time the office opens?"],
    2,
    "What time does the office open?",
    "В вопросе с open перед подлежащим the office ставят does. Окончание третьего лица переходит к вспомогательному глаголу. Порядок the office opens подошёл бы после Could you tell me what time…"
  ],
  [
    "Две недели ремонта",
    "Вы объясняете партнёру, почему временно готовите ужин у сестры. Найдите ошибку в форме глагола.",
    ["I’m cook at my sister’s this week.", "I usually make dinner at home.", "The builders are still working on our kitchen."],
    0,
    "I’m cooking at my sister’s this week.",
    "После I’m для действия в процессе нужна форма cooking. This week задаёт временные рамки, а usually во второй фразе возвращает нас к привычному распорядку."
  ],
  [
    "Возврат платежа",
    "В письме банку одно событие точно датировано вчерашним днём. Где время глагола не подходит к этой дате?",
    ["I’ve checked both accounts.", "The shop has sent the refund yesterday.", "The money hasn’t arrived yet."],
    1,
    "The shop sent the refund yesterday.",
    "Yesterday указывает на завершённый период. Отправку датируем формой sent. В последней фразе важен результат на данный момент, поэтому hasn’t arrived yet уместно."
  ],
  [
    "Две версии договора",
    "В архиве лежат две версии, но исправлена только одна. Вы впервые упоминаете исправленный файл, а затем просите открыть именно его. Где теряется эта связь?",
    ["I’ve attached a revised draft.", "Please open a revised draft.", "The changes are on page four."],
    1,
    "Please open the revised draft.",
    "Первое a вводит документ. Артикль the во второй фразе отсылает к тому самому вложению. С a получатель может решить, что подойдёт любой исправленный вариант."
  ],
  [
    "Вечерний разговор",
    "Вы просите близкого друга помочь обдумать смену работы. Какая просьба содержит ошибку при обозначении количества?",
    ["Could you give me a few advice?", "I’ve had two offers this week.", "Do you have a little time tonight?"],
    0,
    "Could you give me a little advice?",
    "Advice обозначает совет как помощь в целом и не сочетается с a few. Для нескольких отдельных рекомендаций подойдёт a few pieces of advice. Offers, напротив, можно считать по одному."
  ],
  [
    "На встречу без распечатки",
    "Организатор разрешил бумажные копии, но они необязательны. Какая фраза ошибочно вводит запрет?",
    ["You can show your ticket on your phone.", "A member of staff will scan the code.", "You mustn’t print your ticket."],
    2,
    "You don’t have to print your ticket.",
    "Mustn’t запрещает действие. Don’t have to снимает обязанность и оставляет выбор. Человек с распечаткой всё ещё может ею воспользоваться."
  ],
  [
    "Вечер на двоих",
    "Вы хотите поужинать вместе, хотя поздно освободитесь. В какой фразе два союза пытаются связать одну и ту же пару мыслей?",
    ["I have a late meeting on Thursday.", "Although I’ll be home late, but I’d love to have dinner together.", "Could we eat at nine?"],
    1,
    "Although I’ll be home late, I’d love to have dinner together.",
    "Although уже оформляет уступку. Если оставить but, нужно убрать although. Тогда первая часть станет самостоятельным сообщением о позднем возвращении."
  ],
  // B1+
  [
    "Прежний маршрут",
    "Вы рассказываете новому коллеге, как раньше добирались до работы. Какая фраза по ошибке говорит о привычности действия вместо прежнего распорядка?",
    ["I was used to taking the night bus.", "Then the company moved to a new office.", "Now I walk to work."],
    0,
    "I used to take the night bus.",
    "I was used to taking означает, что поездки были привычны и не доставляли особых затруднений. I used to take прямо сообщает о повторявшемся в прошлом действии, которое прекратилось."
  ],
  [
    "Столик на пятницу",
    "Ресторан пока не ответил. Вы только собираетесь забронировать столик. Какая фраза выдаёт намерение за подтверждённую договорённость?",
    ["I’ve sent the restaurant a message.", "If they’re fully booked, we can try the café next door.", "Our table for Friday is confirmed."],
    2,
    "I’m hoping to book a table for Friday.",
    "Is confirmed сообщает о полученном подтверждении. I’m hoping to book сохраняет намерение и объясняет, почему вы всё ещё обсуждаете запасной вариант."
  ],
  [
    "Цена обслуживания",
    "У двух тарифов одинаковые условия оплаты. Сверьте словесное сравнение с ценами в письме и выберите фразу, меняющую направление разницы.",
    ["Plan A costs £90 a month.", "Plan B is £15 cheaper than Plan A.", "The monthly fee for Plan B is £105."],
    1,
    "Plan B is £15 more expensive than Plan A.",
    "Подлежащее в сравнении — более дорогой тариф B. Разница составляет £15. Слово cheaper подошло бы при обратном порядке тарифов."
  ],
  [
    "Дежурства дома",
    "В этом месяце вы с партнёром чередуетесь по субботам. Ваша очередь была дважды из четырёх. Где частота завышена?",
    ["I do the shopping every Saturday.", "We take turns at the weekend.", "You’re on duty next Saturday."],
    0,
    "I do the shopping every other Saturday.",
    "Every Saturday означает каждую субботу. Every other Saturday задаёт чередование через одну. Twice this month передало бы число дежурств без указания ритма."
  ],
  [
    "Перезапуск устройства",
    "В инструкции службы поддержки заменили the router на it. Где местоимение оказалось с неверной стороны частицы?",
    ["Unplug the router for ten seconds.", "Plug it back in.", "Then switch on it."],
    2,
    "Then switch it on.",
    "С существительным возможны switch the router on и switch on the router. Короткое местоимение it в этой конструкции ставят между switch и on."
  ],
  [
    "Выбор переводчика",
    "Объявление адресовано переводчикам, чья специализация — трудовые споры. В каком предложении нарушена связь между человеком и его специализацией?",
    ["We need an interpreter who speciality is employment disputes.", "The hearing will be held online.", "Please send us a link to your profile."],
    0,
    "We need an interpreter whose speciality is employment disputes.",
    "Перед существительным speciality нужна форма whose, связывающая специализацию с человеком. С who можно перестроить фразу и сказать who specialises in employment disputes."
  ],
  [
    "Если заявка задержится",
    "Вы объясняете коллеге, как поступите, если к пятнице подтверждение не придёт. Где в условии ошибочно появилось will?",
    ["The portal usually sends a receipt within an hour.", "If the receipt won’t arrive by Friday, I’ll call the office.", "I’ll send you an update after the call."],
    1,
    "If the receipt doesn’t arrive by Friday, I’ll call the office.",
    "Здесь if вводит обычное условие о будущем. В этой части достаточно Present Simple. В главной части I’ll call выражает ваше решение на случай задержки."
  ],
  [
    "Решение о переезде",
    "Вы обсуждаете возможность переезда с близким человеком. После какого глагола выбрана неверная форма следующего действия?",
    ["I’ve decided to turn down the job in Leeds.", "I’d miss living near my friends.", "I can’t imagine to start again in another city."],
    2,
    "I can’t imagine starting again in another city.",
    "После imagine при прямом обозначении воображаемого действия употребляют форму на -ing. У decide другая модель — decide to do. Форма living после miss тоже естественна."
  ],
  // B2
  [
    "Промежуточный отчёт",
    "Из тридцати запланированных интервью завершены только двенадцать. Найдите фразу, в которой план превратился в достигнутый результат.",
    ["We’ve been interviewing residents since May.", "We’ve completed all thirty interviews.", "Eighteen interviews are still to come."],
    1,
    "We’ve completed twelve of the thirty interviews.",
    "Have been interviewing описывает продолжающуюся работу. Have completed задаёт число завершённых интервью, поэтому рядом с ним нужна фактическая величина. Of the thirty сохраняет размер плана."
  ],
  [
    "Сбой при отправке",
    "Сервер отключился в 16 часов, файл загрузили в 16 часов 10 минут. Какое предложение в объяснительной переворачивает порядок событий?",
    ["The server went offline at four.", "The upload log shows a ten-minute delay.", "We had already uploaded the file when the server went offline."],
    2,
    "The server had already gone offline when we uploaded the file.",
    "Past Perfect переносит отмеченное им событие в более ранний момент относительно второго. Запись подтверждает хронологию. Сама по себе она не объясняет причину задержки."
  ],
  [
    "Проект городского решения",
    "Комиссия лишь предложила изменить маршрут. Голосование совета назначено на среду. Где новость преждевременно сообщает об утверждении?",
    ["The new route has been approved by the council.", "The transport committee published its proposal on Monday.", "Councillors will vote on Wednesday."],
    0,
    "The new route has been proposed by the transport committee.",
    "Has been approved обозначает состоявшееся одобрение. Has been proposed сохраняет стадию предложения, а by the transport committee называет именно того, кто выступил с инициативой."
  ],
  [
    "Протокол встречи",
    "Поставщик сказал «We could explore a discount». Стороны не договорились о скидке. Выберите строку протокола с неподтверждённым обязательством.",
    ["The supplier outlined the current rates.", "The supplier agreed to cut the price.", "We asked for a revised estimate by Monday."],
    1,
    "The supplier suggested exploring a discount.",
    "Agreed to cut приписывает поставщику согласие снизить цену. Suggested exploring сохраняет готовность обсудить такой вариант. Запрос сметы в третьей строке сам по себе ничего не гарантирует."
  ],
  [
    "Сообщение без ответа",
    "Вам известно только время доставки сообщения и отсутствие ответа. Где рассказ о друге превращается в уверенное суждение о его намерении?",
    ["My message was delivered last night.", "He hasn’t replied yet.", "He must have decided to ignore me."],
    2,
    "He may not have had time to reply.",
    "Must have decided выражает сильную уверенность и приписывает человеку осознанное решение. May not have had предлагает одно из возможных объяснений, оставляя место другим версиям."
  ],
  [
    "Условия продления",
    "Вы пока изучаете гипотетическую возможность продления аренды. Где условие сформулировано как уже принятое обязательство?",
    ["We commit to renewing the lease for three years.", "A lower deposit would give us more flexibility.", "Could we discuss the deposit first?"],
    0,
    "We would consider a three-year renewal if the deposit were lower.",
    "Commit to заявляет о принятом обязательстве. Would consider оставляет предметом разговора возможность продления, а if the deposit were lower связывает её с обсуждаемым условием."
  ],
  [
    "Извинение после встречи",
    "Вы уже отправили черновик без согласования и сожалеете об этом. В каком предложении нарушена форма условия о несостоявшемся прошлом?",
    ["I’m sorry I sent the draft without asking you.", "If I would have waited, we could have checked it together.", "I’ll send a correction today."],
    1,
    "If I had waited, we could have checked it together.",
    "В обычном условии о нереализованном прошлом после if ставят had и причастие. Could have checked показывает, какая возможность была упущена. Извинение и обещание исправить письмо сохраняются."
  ],
  [
    "Сроки перехода",
    "Переезд займёт всю пятницу, работы закончатся в субботу. Вы рекомендуете сохранить старый офис до понедельника. Какая фраза ломает обоснование?",
    ["By noon on Friday, we’ll have completed the move.", "The old office can stay open over the weekend.", "I suggest handing back the keys on Monday."],
    0,
    "At noon on Friday, we’ll still be moving equipment.",
    "By noon с Future Perfect обозначает завершение к полудню. At noon с Future Continuous показывает работу в определённый момент. Это объясняет, зачем временно сохранить доступ к обоим офисам."
  ],
  // C1
  [
    "Предмет исследования",
    "В статье изучают, сколько посетители ждут приёма в клинике. В какой строке обзора по ошибке измеряют время ожидания персонала?",
    ["The study draws on appointment logs from three clinics.", "It measures the time spent by staff waiting for patients.", "The authors compare morning and evening appointments."],
    1,
    "It measures the time spent by patients waiting to see a clinician.",
    "В сочетании time spent by staff действующим лицом становится персонал. Оборот by patients устанавливает нужного участника, а to see a clinician уточняет, какого события он ждёт."
  ],
  [
    "Кто читал расшифровки",
    "Во введении к обзору два исследователя сопоставляют интервью. В какой строке причастный оборот по ошибке делает исполнителем неодушевлённый предмет?",
    ["Two reviewers examined the transcripts independently.", "Both flagged the same passage.", "Comparing their notes, a discrepancy came to light."],
    2,
    "Comparing their notes, the reviewers found a discrepancy.",
    "У comparing нет названного исполнителя внутри оборота, поэтому читатель ищет его в подлежащем основной части. Сопоставляли записи рецензенты. Расхождение было результатом сопоставления."
  ],
  [
    "Подпись к графику",
    "Доля ответивших выросла с 40 % до 50 %. В каком предложении перепутаны относительное изменение и процентные пункты?",
    ["The response rate rose by ten per cent.", "It reached fifty per cent in June.", "The survey used the same sampling procedure in both months."],
    0,
    "The response rate rose by ten percentage points.",
    "Вычитание двух долей даёт десять процентных пунктов. Чтобы получить относительный рост, разницу делят на исходные сорок процентов. Он равен двадцати пяти процентам."
  ],
  [
    "Интервью о выгорании",
    "Из восьми сотрудников одной фирмы шестеро связывают снижение усталости с гибким графиком. Где вывод выходит за пределы данных и по причинности, и по охвату?",
    ["We interviewed eight volunteers from one firm.", "Flexible hours prevent burnout in every workplace.", "Six participants described feeling less exhausted."],
    1,
    "Six participants linked flexible hours to feeling less exhausted.",
    "Prevent утверждает причинный эффект, а every workplace распространяет его на все организации. Linked передаёт объяснение самих участников и показывает, кому именно оно принадлежит."
  ],
  [
    "Исключение из правила",
    "В учебной оговорке сказано «A fee applies unless the venue cancels». Выберите неверный пересказ того, что происходит при отмене со стороны площадки.",
    ["The fee is the default.", "The wording includes one express exception.", "The fee still applies if the venue cancels."],
    2,
    "The fee does not apply if the venue cancels.",
    "Unless вводит исключение. При замене unless на if нужно изменить полярность главной части. Слово still в черновике ошибочно сохраняет действие общего правила в исключительном случае."
  ],
  [
    "Слушания о ночных рейсах",
    "Запуск ночного автобуса зависит от одобрения бюджета. Где в условии с инверсией после should поставлена неверная форма глагола?",
    ["Should the council approves the budget, the service will start in May.", "Residents have asked for two additional stops.", "The proposed timetable is open for comment."],
    0,
    "Should the council approve the budget, the service will start in May.",
    "Вынесенное в начало should позволяет опустить if. Глагол после подлежащего остаётся в базовой форме approve. Решение совета по-прежнему представлено как открытое условие."
  ],
  [
    "Что именно задело",
    "В личном письме вы хотите подчеркнуть, что вас задела публичность критики. С самой оценкой вы согласны. Где смысловой акцент попал на другое?",
    ["I agree with your assessment of my work.", "It was the criticism itself that upset me.", "Could we discuss the next draft in private?"],
    1,
    "It was being criticised in public that upset me.",
    "Оборот It was … that выделяет причину переживания. The criticism itself ставит в центр саму критику. Being criticised in public переносит акцент на обстоятельства разговора и объясняет просьбу о приватности."
  ],
  [
    "Два исследования памяти",
    "В одном эксперименте измеряли немедленное узнавание, в другом — свободное воспроизведение через неделю. Где обзор необоснованно объявляет результаты прямым противоречием?",
    ["The first study found a gain in immediate recognition.", "The second found no gain in free recall a week later.", "The latter finding directly refutes the former."],
    2,
    "The studies differ in both the memory task and the delay before testing.",
    "Refutes предполагает опровержение того же тезиса. Здесь различаются и способ проверки памяти, и интервал до неё. Связующая фраза показывает, почему сопоставление требует оговорки."
  ],
  // C2
  [
    "Разногласия в совете",
    "Секретарь сообщил «Not all members endorsed the motion». Где отрицание незаметно распространили на каждого члена совета?",
    ["No member endorsed the motion.", "The motion lacked unanimous support.", "The precise vote count was not disclosed."],
    0,
    "At least one member withheld support.",
    "Not all отрицает единогласие. No member утверждает полное отсутствие поддержки. Из первой формулировки можно вывести, что как минимум один участник не поддержал предложение. Сколько голосовало за, пока неизвестно."
  ],
  [
    "Голос организации",
    "Для годового отчёта американский издатель выбрал согласование committee в единственном числе и местоимение it. Какая строка нарушает этот редакционный выбор?",
    ["The committee has revised its terms of reference.", "It will publish a summary in June.", "The committee are due to meet again in July."],
    2,
    "The committee is due to meet again in July.",
    "Are позволяет видеть за названием группы отдельных людей и встречается, в частности, в британском английском. Здесь издатель последовательно описывает комитет как единый орган. Для сохранения этой перспективы нужно is."
  ],
  [
    "Чья это оценка",
    "Героиня ошибочно полагает, что опоздала на поезд. Какая строка разбора приписывает повествователю её уверенность в том, что поезд ушёл?",
    ["The scene opens with a view of the empty platform.", "The narrator confirms that the train has left.", "The words “Of course she’d missed it again — just her luck!” convey dismay."],
    1,
    "We hear the traveller’s assumption that the train has left.",
    "Of course и just her luck передают субъективную уверенность и досаду. В несобственно-прямой речи третье лицо может соседствовать с интонацией персонажа. Уверенность героини ещё не гарантирует истинности её мысли."
  ],
  [
    "Рекомендация экспертной группы",
    "Эксперты предложили повторный анализ, решение ещё не принято. Какая фраза превращает рекомендацию в сообщение о выполненной процедуре?",
    ["The panel recommended that the data be reanalysed.", "The board has yet to decide whether to proceed.", "The requested reanalysis has been carried out."],
    2,
    "The requested reanalysis is awaiting approval.",
    "В recommended that the data be reanalysed базовая форма be обозначает желаемое действие. Has been carried out уже утверждает его выполнение. Awaiting approval сохраняет различие между экспертной рекомендацией и решением совета."
  ],
  [
    "Пауза в разговоре",
    "Партнёр ответил «Not tonight» на предложение поговорить о переезде. Где вы приписали короткой реплике отказ от самого переезда?",
    ["I understand you’ve ruled out moving altogether.", "I won’t bring it up again tonight.", "Would you rather talk at the weekend?"],
    0,
    "I understand you’d rather not talk about moving tonight.",
    "Пропущенные слова восстанавливаются из предложения поговорить. Tonight ограничивает отказ во времени. Ruled out moving altogether добавляет окончательное решение о переезде, которого собеседник не сообщал."
  ],
  [
    "Пунктуация и доступ",
    "Только часть исследователей прошла проверку. В какой строке запятые создают впечатление, что её прошли все?",
    ["Access to the archive is restricted.", "The researchers, who passed the checks, can consult the files.", "The remaining applicants will be notified next week."],
    1,
    "The researchers who passed the checks can consult the files.",
    "Без запятых who passed the checks выделяет нужную группу исследователей. Парные запятые превращают этот признак в добавочное замечание об уже определённой группе и меняют естественное прочтение ограничения."
  ],
  [
    "Вопрос о задержке",
    "На пресс-конференции подрядчик сослался на нехватку материалов. Независимой проверки ещё нет. Какая фраза ошибочно выдаёт его версию за вывод вашей комиссии?",
    ["Our inquiry has established that a shortage caused the delay.", "We have requested the delivery records.", "We expect to report back on Thursday."],
    0,
    "The contractor attributes the delay to a shortage of materials.",
    "Has established закрепляет вывод за комиссией и сообщает о завершённой проверке причины. Attributes передаёт объяснение подрядчика с явной ссылкой на источник. Запрос документов остаётся отдельным фактом."
  ],
  [
    "Ответ рецензенту",
    "Рецензент попросил объяснить исключение двух наблюдений. Решение исключить их вы приняли ещё до рецензирования. Где вы невольно передали ему авторство этого решения?",
    ["We excluded two observations before submitting the manuscript.", "The reviewer asked us to explain our rationale.", "At the reviewer’s request, we excluded the two observations."],
    2,
    "At the reviewer’s request, we clarified why we had excluded them.",
    "Вводное at the reviewer’s request относится к действию в главной части. Теперь просьба касается уточнения текста. Had excluded возвращает исходное решение авторам и помещает его раньше внесённой правки."
  ]
];
