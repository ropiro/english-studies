// An original telephone exchange. All names, works and documents are fictional.
const openingScene = {
  title: 'The name under the photograph',
  genre: 'Звонок из типографии',
  brief:
    'В каталоге выставки под фотографией стоит имя Анны. До печати двадцать минут. Послушайте звонок из типографии. Может ли Том запускать тираж?',
  lines: [
    [
      'Hi, Anna. It’s Tom at the printer’s. I’ve got your catalogue here. There’s just one thing about that photo of the empty cinema.',
      'Анна, привет. Это Том из типографии. Каталог у меня. Есть один вопрос по снимку пустого кинотеатра.',
      'There’s just one thing',
      'Том уже назвал предмет разговора и теперь даёт понять, что возникла заминка. В there’s слышно сокращённое there is. Слово just смягчает начало разговора. Из него нельзя заключить, что проблема пустяковая.',
      'Tom',
    ],
    [
      'The one on the cover? What’s wrong with it?',
      'Тот, что на обложке? А что с ним?',
      'The one on the cover',
      'One здесь заменяет уже названное photo. Слово the показывает, что Анна ждёт узнавания. Если спросить Is there a photo on the cover?, вопрос будет уже о том, есть ли там вообще фотография.',
      'Anna',
    ],
    [
      'Well, your name’s under it. But the note you sent says, ‘Please credit the photographer.’ Is that you?',
      'Ну, под ним стоит твоё имя. Но в записке ты просишь указать фотографа. Это ты?',
      'your name’s under it',
      'Раскройте ’s как is. Получится your name is under it. По-русски мы можем сказать «под снимком твоё имя» и обойтись без глагола. По-английски is связывает name с местом. Местоимение it отсылает к фотографии.',
      'Tom',
    ],
    [
      'Oh, I see. I’m the editor. I choose the photographs and write the captions. My sister took that one. We’ve got the same surname.',
      'А, понятно. Я редактор. Я отбираю фотографии и пишу подписи. Этот снимок сделала моя сестра. У нас одна фамилия.',
      'I’m the editor. I choose the photographs',
      'Первая фраза отвечает на вопрос «Кто вы?» Сочетание I’m раскрывается как I am. Дальше вопрос уже другой — «Что вы делаете?» На него отвечает сам глагол choose. Фраза I am choose смешала бы эти две конструкции. В I’m choosing the photographs Анна говорит о процессе отбора.',
      'Anna',
    ],
    [
      'Right. So I’ll put your sister’s name on the cover. Can we go ahead with the rest? The press is free for another twenty minutes.',
      'Хорошо. Тогда поставлю на обложку имя твоей сестры. Остальное можно печатать? Машина свободна ещё двадцать минут.',
      'your sister’s name',
      'Сравните с your name’s under it. Здесь после ’s стоит существительное name. Подстановка is дала бы your sister is name. Апостроф показывает, чьё это имя. На слух оба окончания могут звучать одинаково. Выручает следующее слово.',
      'Tom',
    ],
    [
      'Hang on. I check the captions, but Rob approves the whole catalogue. He’s in a meeting. Can you send me the new cover first?',
      'Подожди. Я проверяю подписи, но весь каталог утверждает Роб. Он на совещании. Можешь сначала прислать мне новую обложку?',
      'I check the captions, but Rob approves the whole catalogue',
      'У check и approves разные исполнители и разные объекты. Анна проверяет подписи. Роб утверждает весь каталог. Утвердить по-английски approve. После Rob у глагола появляется -s, как после he. Само слово editor ещё не сообщает, кто вправе разрешить печать.',
      'Anna',
    ],
  ],
  questions: [
    [
      'Why does Tom call Anna?',
      [
        [
          'He wants her to pick a different cover.',
          'Том спрашивает о подписи под уже выбранной фотографией. Он нигде не просит другой снимок.',
        ],
        [
          'He wants to check who took the picture.',
          'Том видит имя Анны, но не уверен, что снимок сделала именно она. Его вопрос Is that you? относится к слову photographer.',
        ],
        [
          'He needs permission to use an empty cinema.',
          'Кинотеатр изображён на снимке. Никто не собирается арендовать его или проводить там выставку.',
        ],
      ],
      1,
      2,
    ],
    [
      'What does Anna ask Tom to send her?',
      [
        [
          'A copy of the revised cover.',
          'В конце Анна просит сначала прислать ей исправленную обложку. First задаёт порядок действий.',
        ],
        [
          'A list of all the captions.',
          'Анна говорит, что проверяет подписи. Просьба в конце касается другого объекта.',
        ],
        [
          'Her sister’s original photograph.',
          'Нужный снимок уже есть в каталоге. Уточнить нужно авторство.',
        ],
      ],
      0,
      5,
    ],
    [
      'What can Tom safely assume at the end of the call?',
      [
        [
          'Anna can approve the catalogue while Rob is busy.',
          'He’s in a meeting сообщает, где Роб. Из этой фразы не следует, что его полномочия перешли Анне.',
        ],
        [
          'Rob has already seen and approved the catalogue.',
          'Rob approves описывает обычное распределение ролей. В разговоре нет подтверждения, что Роб уже одобрил именно этот тираж.',
        ],
        [
          'The credit needs changing, but he still needs a decision about printing.',
          'Анна просит новую обложку и называет того, кто утверждает каталог. Ни имени сестры, ни разрешения печатать Том пока не получил.',
        ],
      ],
      2,
      5,
    ],
  ],
  contrast: [
    'Rob approves the whole catalogue.',
    'Rob has approved the whole catalogue.',
    'Первая фраза в ответ на вопрос о полномочиях описывает, кто обычно принимает решение. Вторая сообщает о принятом решении, которое важно сейчас. Сравните «Роб утверждает каталог» и «Роб уже утвердил каталог». Если вы ответите второй фразой, печатник может решить, что согласование позади. В разговоре оснований для этого нет.',
  ],
  turn: [
    'Anna, I’ve just checked the file. I’ve got two names here, Anna Bell and Nina Bell. Which one goes under the photo? And can I start printing?',
    'Вы Анна. Снимок сделала Нина. До начала следующего заказа осталось пять минут, Роб ещё на встрече. Ответьте Тому двумя-тремя фразами. Разделите то, что он уже может сделать, и то, с чем нужно подождать.',
    'Please put Nina Bell under the photo. I check the captions, but Rob approves the catalogue. Please send me the new cover and hold off on printing until you hear from him.',
    'В первой фразе есть и нужное имя, и место для него. Во второй объяснена граница полномочий. В последней hold off on printing означает «пока отложить печать». Проще можно сказать Please don’t print it yet. В таком случае добавьте, чьего ответа ждёте.',
  ],
};

const openingPhrases = [
  [
    'at the printer’s',
    'У названий некоторых мастерских или магазинов последнее слово можно опустить. At the printer’s означает «в типографии». Обычный офисный принтер — a printer. На слух прислушайтесь к короткому /z/ в конце printer’s.',
    'I left the proofs at the printer’s.',
  ],
  [
    'What’s wrong with it?',
    'Анна предполагает, что с обложкой что-то не так. Более нейтральное What about it? оставило бы причину вопроса открытой. Вопрос What’s wrong with you? в зависимости от интонации может прозвучать как упрёк.',
    'What’s wrong with the first version?',
  ],
  [
    'credit the photographer',
    'Глагол credit здесь означает «указать автора». В подписи Photo credit будет стоять перед именем фотографа. Если нужно назвать и человека, и его вклад, можно сказать credit someone with something.',
    'The article credits Jo with the discovery.',
  ],
  [
    'take a photograph',
    'По-английски снимок делают с глаголом take. В прошедшем времени его форма took. В My sister took that one слово one позволяет не называть фотографию второй раз.',
    'Who took the photograph on the back cover?',
  ],
  [
    'go ahead with',
    'Том спрашивает, можно ли приступить к работе. Сравните с Go ahead. Так часто дают разрешение. The press здесь означает печатную машину, а free сообщает, что она пока свободна.',
    'Can we go ahead with the second edition?',
  ],
  [
    'Hang on',
    'Так собеседника просят остановиться или подождать. В разговоре с незнакомым заказчиком мягче прозвучит Could you give me a moment? Попробуйте сказать одну и ту же просьбу коллеге и клиенту.',
    'Hang on, I need to check one more thing.',
  ],
];
