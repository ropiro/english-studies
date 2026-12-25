const cases = [
  {
    "level": 0,
    "title": "Кто заберёт Лизу?",
    "field": "Семья и дети",
    "scene": "У Лизы сегодня занятие в бассейне. Пишет второй родитель. Ты можешь быть в бассейне к пяти, у тебя есть запасной ключ от дома. Завтра Лизу нужно забрать в четыре.",
    "input": "Hi! My train is late. Can you pick Lisa up from the pool today? Her class usually ends at five, but the coach said they might finish early. I’ve got the house key. Can you get in? I can pick her up tomorrow.",
    "task": "Ответь одним сообщением. Скажи, когда сможешь приехать, выясни точное время окончания и успокой собеседника насчёт ключа. Уточни, сможет ли он забрать Лизу завтра в четыре.",
    "model": "Yes, I can get there by five. What time does the class end today? Can you check with the coach? Don’t worry about the key. I’ve got a spare one. Can you pick Lisa up at four tomorrow?",
    "why": "By five означает «не позднее пяти». В вопросе What time does the class end? время передаёт does, поэтому у end нет окончания -s. A spare one заменяет a spare key и помогает избежать повтора.",
    "twist": "Приходит ответ «They finish at a quarter to five. My sister can be there at half past four.» Попроси договориться с сестрой, чтобы она встретила Лизу и подождала с ней до твоего приезда. Назови оба времени."
  },
  {
    "level": 0,
    "title": "Другу сейчас трудно",
    "field": "Дружба",
    "scene": "Ты обещала встретиться с другом после его собеседования. Твоё совещание затянулось. Сейчас шесть вечера, ты свободна для звонка через 20 минут или для встречи завтра утром в девять.",
    "input": "I didn’t get the job. Are we still meeting at the café at six? I’m outside now. I really don’t want to go home and sit on my own.",
    "task": "Напиши другу сразу. Признай обе неприятности, возьми на себя ответственность за опоздание и предложи два конкретных варианта. Дай понять, что ему незачем ждать у кафе.",
    "model": "I’m so sorry about the job. I’m sorry I kept you waiting, too. I’m still in a meeting. Please don’t wait outside. I can call you at six twenty, or we can have breakfast tomorrow at nine. What would help you most?",
    "why": "About the job выражает сочувствие. I kept you waiting показывает, за что ты отвечаешь сама. Последний вопрос позволяет другу выбрать, что ему сейчас подходит.",
    "twist": "Друг пишет «I don’t feel like talking. Could we just go for a walk tomorrow?» Подтверди то же утреннее время, назначь место встречи и сними ожидание, что ему придётся объяснять случившееся."
  },
  {
    "level": 0,
    "title": "Встреча в другой комнате",
    "field": "Работа",
    "scene": "Ты организуешь встречу с партнёрами. В календаре пока указаны среда и зал Green. Клиент уже подтвердил, что в четверг приедут семь человек, включая тебя. Экран для встречи не понадобится.",
    "input": "The Green Room is closed on Wednesday. We can offer you the Blue Room on Thursday at ten. It has six chairs, but we can bring two more. Do you need a screen? Please let me know before I book the room.",
    "task": "Ответь администратору. Выбери предложенный вариант, попроси ровно столько дополнительных стульев, сколько нужно, и ответь про экран. Дождись подтверждения бронирования перед изменением календаря.",
    "model": "Thursday at ten works for us. Could you book the Blue Room, please? There are seven of us, so we need one more chair. We don’t need a screen. Please let me know when the room is booked. I’ll update the calendar then.",
    "why": "There are seven of us включает автора в общее число. One more chair достраивает шесть мест до семи. When the room is booked отделяет просьбу о бронировании от подтверждённого факта.",
    "twist": "Администратор уточняет «The Blue Room is only free until eleven. Would that work?» Встреча займёт 75 минут. Предложи начать на 15 минут раньше и проверь, свободен ли зал."
  },
  {
    "level": 1,
    "title": "Выходные вдвоём",
    "field": "Любовь и отношения",
    "scene": "Вы с партнёром давно планировали субботу вдвоём. Воскресенье у тебя занято до обеда. Ты рада видеть его близких, но хочешь сохранить ваши планы. Гостей пока никто не приглашал.",
    "input": "Mum and Dad are thinking of coming over on Saturday. I know we’ve been looking forward to a day together, but we haven’t seen them for a while. I haven’t asked them yet. How would you feel about having them here for lunch?",
    "task": "Запиши голосовое сообщение. Покажи, что слышишь обе потребности. Скажи, чего хочешь сама, без упрёка предложи другое время и попроси согласовать его до приглашения.",
    "model": "I’d love to see them. I’ve missed our time together, too, and I really want to keep Saturday just for us. How about inviting them for lunch on Sunday at two? I’ll be free by then. Can we agree on a time before you ask them?",
    "why": "I’ve missed и I’d love показывают отношение к обеим частям разговора. Keep Saturday just for us прямо называет желание. How about требует формы inviting. Последний вопрос оставляет приглашение совместным решением.",
    "twist": "Партнёр отвечает «They have to leave on Sunday morning. What if we all had breakfast on Saturday?» Ты согласна на час до десяти. Предложи понятный план и проверь, подходит ли он обоим."
  },
  {
    "level": 1,
    "title": "Заявку получили",
    "field": "Государственные услуги",
    "scene": "Для городского читательского клуба вы подали заявку на зал. Координатор просит сегодня объявить мероприятие. У тебя есть подписанная форма, но пока неизвестно, куда её отправить. Сначала ответь сотруднице центра Эмме.",
    "input": "Thank you for your application for the community hall on 12 May. We have received your booking request. We still need a signed copy of the event form by 5 May. We will review your request once we have the form. Please wait for written approval before announcing the event.",
    "task": "В письме Эмме назови дату мероприятия и срок подачи формы, задай вопрос о способе отправки. Отдельной фразой по-английски сообщи координатору, что сейчас можно сказать о брони и публикации.",
    "model": "Dear Emma,\nThank you for your message about our request for the hall on 12 May. I have the signed form ready. Can I send it to you by email, or should I bring it to the centre by 5 May?\nBest wishes,\nAlex\n\nFor the coordinator\nThe centre has received our request, but we still need written approval before we announce the event.",
    "why": "Received подтверждает получение заявки. Will review описывает следующий этап, а письменного разрешения пока нет. On 12 May указывает на день события, by 5 May задаёт крайний срок для формы.",
    "twist": "Приходит письмо «Email is fine. Please send the form to the events team and copy me in.» Адреса команды в письме нет. Попроси его и уточни, нужно ли дополнительно приносить бумажный оригинал."
  },
  {
    "level": 1,
    "title": "Когда хочется сразу помочь",
    "field": "Психология общения",
    "scene": "Коллега попросила поговорить после трудной встречи. У тебя сейчас десять минут, а после трёх дня есть полчаса. Ты не знаешь, почему руководитель поступил именно так.",
    "input": "I spent all week preparing that report. In the meeting, Ben thanked everyone except me. He’s probably angry with me. I’m thinking of sending him a long message right now. Could we talk?",
    "task": "Ответь как коллега. Отрази факт и возможное чувство, сохрани неопределённость насчёт мотивов Бена. Предложи оба окна для разговора и уточни, хочет ли она совета или только выговориться.",
    "model": "You worked on that report all week, and Ben didn’t thank you. That sounds upsetting. I don’t know why he did that. I’ve got ten minutes now or half an hour after three. Would you like me to listen, or do you want to think about the message together?",
    "why": "That sounds upsetting оставляет место для поправки. I don’t know why he did that удерживает границу между событием и догадкой. Внутри косвенного вопроса why he did that сохраняется прямой порядок слов.",
    "twist": "Коллега поправляет «I’m embarrassed more than anything. Could you help me write just one line?» Прими поправку и предложи одну спокойную фразу, которой она может спросить Бена о своей роли в проекте."
  },
  {
    "level": 2,
    "title": "Цена тишины",
    "field": "Бизнес",
    "scene": "Ты ведёшь переговоры о площадке для закрытого семинара на 40 человек. Отдельный зал обязателен. Общий предел расходов — £1 500. Для брони нужно внутреннее одобрение. Решение будет только в среду к полудню.",
    "input": "Our standard package costs £34 per person, including lunch. A private room adds £180 in total. Alternatively, we can offer a lighter lunch at £31 per person with the same room charge. All prices include tax. We can hold the room at no charge until Tuesday at noon. Shall I confirm the standard package today?",
    "task": "Напиши менеджеру площадки. Сравни общую стоимость двух подходящих по формату вариантов. Выбери тот, что укладывается в бюджет, попроси продлить бесплатный резерв до среды, двух часов дня, и обозначь предел своих полномочий. Внутренний лимит не раскрывай.",
    "model": "Thanks for the breakdown. For 40 guests, I make that £1,540 for the standard package with a private room and £1,420 for the lighter lunch with the same room. We’d prefer the second option, subject to internal approval. Could you hold the room at no charge until 2 pm on Wednesday? We expect a decision by noon that day. Please wait for my written confirmation before making a booking.",
    "why": "Для первого варианта расчёт даёт 40 × 34 + 180 = 1 540, для второго — 40 × 31 + 180 = 1 420. I make that приглашает проверить сумму. Subject to internal approval ограничивает обещание. Hold и book разделяют временный резерв и окончательную бронь.",
    "twist": "Менеджер пишет «We can extend the hold for a non-refundable £90, payable on top of the package.» Пересчитай сумму и попроси зачесть сбор в стоимость обеда, если бронь состоится. Не санкционируй платёж."
  },
  {
    "level": 2,
    "title": "Получили или приняли?",
    "field": "Право и договоры",
    "scene": "Ты готовишь ответ поставщику по учебному договору. Макеты пришли во вторник 3 июня. В тот же день менеджер написал «Files received, thank you». Сейчас четверг 5 июня. Понедельник–пятница считаются рабочими днями, праздников на этой неделе нет. Стороны используют одно время.",
    "input": "The client must either approve the designs in writing or send a list of changes by 5 pm on the third working day after delivery. A message confirming delivery alone does not count as approval.\n\nThe supplier writes, “As you accepted the designs on Tuesday, we’ve scheduled printing for Friday morning. Please confirm.”",
    "task": "Вежливо исправь трактовку поставщика. Покажи, как считаешь срок, процитируй достаточное основание и попроси пока отложить печать. Не придумывай дополнительных договорных запретов или последствий молчания.",
    "model": "Thanks for checking. Our Tuesday message confirmed delivery only. The agreement says that this “does not count as approval”. The three working days after delivery are Wednesday, Thursday and Friday, so our response is due by 5 pm on Friday, 6 June. We’ll send written approval or a list of changes by then. Could you please hold off on printing until you hear from us?",
    "why": "After delivery исключает вторник из счёта. Confirmed delivery only сужает предмет подтверждения. Could you please hold off оформляет остановку печати как просьбу. В приведённом пункте нет прямого запрета на печать и нет правила об автоматической приёмке.",
    "twist": "Поставщик предлагает «We can wait until noon on Friday if you agree to treat silence as approval.» Ответь в двух предложениях. Отклони изменение и сохрани исходный срок и оба варианта ответа."
  },
  {
    "level": 2,
    "title": "Учиться утром полезнее?",
    "field": "Университет и наука",
    "scene": "В учебной группе обсуждают данные языкового центра. Тебе нужно дать устный комментарий для семинара. Все числа относятся к вымышленным группам, шкала теста от 0 до 100.",
    "input": "Students chose a morning or evening course. The 24 morning students scored an average of 72 before the course and 81 afterwards. The 24 evening students went from 61 to 73. Both groups took the same tests. The newsletter headline reads, “Morning classes make students learn faster.”",
    "task": "Сопоставь итоговые баллы и прирост в обеих группах. Объясни, чего не доказывают эти данные, предложи одно улучшение исследования и закончи более точным английским заголовком.",
    "model": "The morning group finished eight points ahead, 81 to 73. But they started eleven points ahead. Their average score rose by nine points, while the evening group gained twelve. Students chose their own classes, so the groups may have differed in other ways. We also don’t know how much time they spent studying. In a follow-up study, we could randomly assign willing students to the two time slots. I’d suggest the headline “Morning group scores higher, evening group gains more”.",
    "why": "Finished ahead сравнивает положение в конце. Rose by и gained показывают изменение, а не итог. Одинаковое число участников не устраняет различий на старте. Отдельная оговорка про время нужна для вывода о скорости обучения.",
    "twist": "Однокурсник возражает «Then evening classes clearly work better, don’t they?» Согласись с тем, что действительно показывает прирост, и назови одно возможное альтернативное объяснение без утверждения, что оно доказано."
  },
  {
    "level": 3,
    "title": "«Он просто не старается»",
    "field": "Дети и психология",
    "scene": "Ты модерируешь встречу семьи и школьного психолога. Родитель разрешил передать учителю только наблюдения о работе на занятиях и согласованные учебные шаги. Семейные обстоятельства и содержание личных бесед остаются закрытыми.",
    "input": "Teacher’s note\n“He just doesn’t try when we write in class. On Monday and Thursday he handed in a blank page after the ten-minute task.”\n\nParent’s note\n“He explained both stories to me in great detail at home. He’s worried about our move. Please keep that between us.”\n\nMeeting record\nEveryone agreed to try a two-minute oral rehearsal before each writing task for a fortnight.",
    "task": "Напиши краткую записку учителю от лица ведущего встречи. Опирайся на разрешённые наблюдения, убери ярлык, уточни длительность пробного периода и предложи два наблюдаемых показателя для следующего обсуждения. Отдели новую идею от уже согласованного.",
    "model": "On Monday and Thursday, the pupil handed in a blank page after a ten-minute writing task. These two observations leave open the question of why he handed in blank pages. We agreed to give him two minutes to rehearse aloud before each writing task for the next fortnight. To help us review the trial, could you record how long it takes him to write the first word and how many sentences he completes during each ten-minute task? If he doesn’t start, please record that separately. We can review the pattern together at the end of the fortnight.",
    "why": "Leave open сохраняет неопределённость причин. We agreed фиксирует договорённость, а could you record обозначает новое предложение. Записка не раскрывает домашний рассказ, предположения о переезде и детали частного разговора. Отсутствие первой записи учитывается отдельно.",
    "twist": "Учитель спрашивает «Is there something going on at home that I should know about?» Сохрани границу конфиденциальности, ничего не подтверждая и не отрицая, и предложи полезный вопрос для следующего наблюдения."
  },
  {
    "level": 3,
    "title": "Пустое кресло",
    "field": "Чтение и культура",
    "scene": "В книжном клубе возник спор о финале вымышленного рассказа. Одни видят примирение, другие — отказ героини ждать. Тебе нужно вернуть обсуждение к тексту и при этом отстоять собственное прочтение.",
    "input": "On the first Sunday in May, Ada put the second cup back in the cupboard. She left his chair by the window, though it blocked the light. At four, when the ferry usually came in, she moved her book to the other side of the table. The telephone rang twice. By the time she reached it, the room was quiet again. She opened the window.",
    "task": "Сформулируй две правдоподобные интерпретации. Для каждой приведи по две разные детали. Выбери более убедительную для себя, объясни предел вывода о телефонном звонке и закончи вопросом, который приглашает возразить по тексту.",
    "model": "Putting the cup away and opening the window could suggest that Ada is making room for a life of her own. Yet she keeps his chair even at the cost of daylight, and the narrator still marks time by the ferry’s arrival. Those details leave space for the hope of reconciliation. I’m more persuaded by the first reading because the final action is Ada’s own choice after the silence. We know she went to answer the phone, but we have no idea who called. How would you read the ending if the chair had been moved as well?",
    "why": "Could suggest и leave space for вводят интерпретацию. The narrator still marks time точно приписывает упоминание парома рассказчику. Голос звонившего в тексте не звучит. В последнем вопросе had been moved создаёт воображаемую версию уже прочитанного финала.",
    "twist": "Участник говорит «You’re treating an open window as a symbol. What if the room was simply too warm?» Уступи один пункт, сохрани основной тезис и обоснуй его другой деталью."
  },
  {
    "level": 3,
    "title": "Решение для городского совета",
    "field": "Государство и общество",
    "scene": "Из двух пилотных программ город может продлить только одну. Приоритет совета — дать доступ жителям, которые раньше не пользовались библиотекой. Потолок расходов на повторение пилота — £12 000. Секретарь просит рекомендацию для открытого заседания.",
    "input": "Pilot A brought 800 individual visitors to late library openings. Of these, 160 were first-time library users. It cost £8,000. Pilot B brought 500 individual visitors to mobile libraries. Of these, 200 were first-time users. It cost £12,000. Costs are expected to stay the same next term. We did not track repeat visits or ask what people would have done without either pilot.",
    "task": "Представь рекомендацию вслух. Для обеих программ назови долю новых пользователей и затраты на одного нового пользователя. Объясни, почему две меры успеха приводят к разным предпочтениям, и предложи способ проверить один из неизвестных результатов.",
    "model": "I’d renew the mobile libraries if our priority is the number of first-time users we can reach within budget. They reached 200, or 40% of visitors, compared with 160, or 20%, at late openings. Late openings were more economical per first-time user, at £50 against £60 for the mobile service. The mobile option uses the full £12,000, so there’s no margin for a cost increase. These figures tell us who attended. They can’t establish how many would otherwise have stayed away. Next term, we could invite first-time users to report after three months whether they’ve used the library again.",
    "why": "У каждой доли свой знаменатель. 160 из 800 дают 20%, 200 из 500 — 40%. Деление всей стоимости на число новых пользователей даёт £50 и £60. Оговорка if our priority is связывает выбор с критерием совета. Повторный опрос измерит возвращение участников, но сам по себе не докажет причинный эффект программы.",
    "twist": "Председатель сообщает «The mobile operator has just raised its fee by 5%. Our cap is fixed.» Пересчитай стоимость и пересмотри рекомендацию. Укажи, при каком условии первоначальный выбор ещё возможен."
  },
  {
    "level": 4,
    "title": "Три дня на ответ",
    "field": "Переговоры и право",
    "scene": "В учебных переговорах стороны согласовали порядок пересмотра цены. Ты ведёшь протокол на английском. Задача — вернуть в текст только согласованные условия. Как скоро закупщик обязан ответить, пока не обсуждалось.",
    "input": "Agreed record\nA supplier may request a price review by notifying the buyer within three calendar days after receiving a revised specification. A late request may still be considered at the buyer’s discretion. Any price change requires both parties’ written agreement.\n\nProposed clause\n“The buyer shall review any request within three days of receipt of revised specifications. The supplier’s proposed price will apply unless the buyer objects in writing.”",
    "task": "В письме другой стороне укажи, как проект перераспределил срок, усмотрение и риск молчания. Предложи цельную замену оговорки. Сохрани круг участников, вид дней, основание отсчёта и правило позднего обращения. Не заполняй пробел о сроке ответа своим условием.",
    "model": "Thank you for circulating the draft. The three-day window we discussed governs notice by the supplier. The draft puts a deadline on the buyer’s review instead, leaves the recipient of the specification unclear and appears to require a review even of late requests. It would also allow silence to bring a new price into effect. We haven’t settled a response time for the buyer.\n\nI suggest the following wording.\n\n“The supplier may request a price review by notifying the buyer within three calendar days after the supplier receives a revised specification. The buyer may, at its discretion, consider a request made after that period. Any change to the price requires the written agreement of both parties.”",
    "why": "Governs notice указывает, к какому действию относится срок. Appears to require оставляет место для обсуждения неоднозначного проекта. Повтор the supplier устраняет неясность получателя. В новой редакции молчание не превращается в согласие, а срок ответа покупателя остаётся открытым.",
    "twist": "Контрагент отвечает «Could we replace the last sentence with “Any change must be confirmed in writing”?» Объясни, кто исчез из условия и чем подтверждение может отличаться от согласования. Дай короткую равноценную исходной замену."
  },
  {
    "level": 4,
    "title": "Пределы доказательств",
    "field": "Научное письмо",
    "scene": "Ты рецензируешь аннотацию вымышленного исследования онлайн-семинаров. Авторы просят сохранить убедительную подачу. Читатели журнала должны видеть, как устроена выборка и где заканчиваются наблюдения.",
    "input": "Draft abstract\n“Peer feedback transforms academic writing. Students who exchanged comments outperformed their peers by six points, proving that the intervention works for all postgraduate writers.”\n\nStudy notes\nOf 120 volunteers at one university, 70 chose peer feedback and 50 chose individual revision. Final essays were available for 40 in each group. Their mean scores were 78 and 72 respectively. One tutor, aware of group membership, marked all final essays. No baseline writing scores were collected.",
    "task": "Перепиши научный вывод в пределах 100 английских слов. Сохрани все размеры групп, средние баллы и разницу. Покажи, кто попал в анализ и как выбывание, исходные различия и оценивание ограничивают вывод. Отдельным предложением предложи редактору заголовок без причинного утверждения.",
    "model": "At one university, 70 of 120 volunteers chose peer feedback and 50 chose individual revision. Final essays were available for 40 students in each group. Mean scores for these essays were 78 and 72 respectively, a six-point difference favouring peer feedback. Missing essays were more common in the feedback group. Self-selection and the absence of baseline scores leave initial differences unresolved. A single tutor knew each writer’s group when marking the essays, so assessment bias cannot be ruled out. The observed difference does not establish a treatment effect.\n\nI suggest the title “Final essay scores by revision method at one university”.",
    "why": "Для анализа осталось по 40 работ, хотя группы начинали с 70 и 50 участников. Доля отсутствующих работ в первой группе выше. До итогового анализа не дошли 30 работ из 70 в первой группе и 10 из 50 во второй. For these essays ограничивает вывод измеренными работами. Cannot be ruled out указывает на возможность смещения без обвинения преподавателя. Название описывает сравнение и границы выборки.",
    "twist": "Редактор спрашивает «Can we at least call the difference statistically significant?» Ответь, каких данных для такого вывода не хватает и почему даже статистически значимая разница не устранила бы проблему самоотбора."
  },
  {
    "level": 4,
    "title": "Защита спорного тезиса",
    "field": "Академическая дискуссия",
    "scene": "На защите магистерской работы о доступности городских консультаций оппонент ставит под сомнение твой главный тезис. Время ответа ограничено примерно одной минутой. От тебя ждут ясного определения участия, признания сильного возражения и содержательного ответа.",
    "input": "Thesis claim\n“Moving consultations online widened participation.”\n\nEvidence\nIn the final year of in-person meetings, 240 residents contributed, 90 for the first time. In the first online year, 360 residents contributed, 80 for the first time. The city also introduced reminder emails that year. The records contain no demographic data.\n\nExaminer\n“If fewer new voices came forward, in what meaningful sense did participation widen?”",
    "task": "Ответь оппоненту по-английски. Разведи масштаб, приток новых участников и разнообразие. Сравни и числа, и доли новичков, исключи неоправданную причинность, сформулируй защищаемый тезис и предложи сравнение, способное отделить влияние рассылок от формата.",
    "model": "You’re right to question the word “widened”. I used it to mean that more residents contributed, but it also suggests a broader mix of voices. The total rose from 240 to 360, while the number of first-time contributors fell from 90 to 80. Their share dropped from 37.5% to about 22%. We can’t assess demographic diversity from these records. My narrower claim is that participation grew in scale during the first online year, even as fewer newcomers contributed. The emails began at the same time. To separate the two effects, I’d randomly assign comparable consultations to online or in-person delivery and, within each format, to reminders or no reminders. I’d report total and first-time participation separately.",
    "why": "Ответ сначала принимает сильную часть возражения, затем уточняет значение widened. Сократились и доля новичков, и их число. During передаёт совпадение во времени. Предложение сравнить четыре сочетания двух условий позволяет отдельно исследовать формат, рассылку и возможную зависимость их эффектов друг от друга.",
    "twist": "Оппонент возражает «The city won’t randomise access. What evidence could you collect without changing anyone’s options?» Предложи наблюдательное сравнение, назови одно допущение и признай, какой альтернативный вывод останется возможным."
  }
];
