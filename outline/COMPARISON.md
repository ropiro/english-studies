# Сопоставление программ английского и испанского

[Открыть оглавление](https://ropiro.github.io/english-studies/) · [Внешние ориентиры и последовательность разбора](COVERAGE.md) · [Принципы работы над будущим текстом](PROMPTS.md)

## Как считали

Считается каждое название в массиве `topics` на последнем уровне оглавления. Название главы, подраздела или строки меню к числу тем ничего не прибавляет. Строка с несколькими сопоставленными примерами даёт одну тему. В английском для сопоставления использованы видимые разделы, в исходных данных это элементы `program.json`. Части и группы видны в оглавлении. Сводные числа здесь включают шесть разделов архива, которые на сайт не выводятся. Прежняя английская редакция называла эти видимые единицы блоками.

| Оглавление | Разделы | Главы | Подразделы | Темы |
|---|---:|---:|---:|---:|
| [Испанский, 59ac0e2](https://github.com/ropiro/spanish-atlas/tree/59ac0e2cea1665947df4b97fb71bcad457109a44/outline) | 43 | 220 | 792 | 3 571 |
| [Испанский, 61fb4af](https://github.com/ropiro/spanish-atlas/tree/61fb4af2fbf15c73365fc9d7a17acc3fabce7c75/outline) | 51 | 238 | 893 | 4 123 |
| [Английский до пересмотра, 7a1981c](https://github.com/ropiro/english-studies/tree/7a1981c044d43a5537d5768abd57be1776f0b2c6/outline) | 73 | 316 | 951 | 3 499 |
| [Английский после пересмотра](program.json) | 78 | 376 | 1 465 | 6 195 |

Количество названий показывает степень детализации плана. Оно не измеряет время на освоение, трудность, качество объяснений или уровень владения. В одном языке отдельная крупная тема может соответствовать нескольким разным конструкциям другого языка. Поэтому набор разделов определяется английским материалом.

## Что исправлено

В предыдущей редакции начало курса оказалось слишком узким. У читателя сразу спрашивали о смысле письма, не вводя предмет изучения. В начале рассматривается устройство английской фразы. История языка и его распространение перенесены к соответствующим дисциплинам. Систему языка, устную и письменную речь и единицы анализа рассматриваем последовательно. Разбор синтаксических функций перенесён за валентность. Разбор переписки следует за прямой и косвенной речью. Исторический раздел сохраняет самостоятельную задачу. Там читатель уже сопоставляет источники и ищет объяснение современным формам.

Прошлая сборка запрещала одинаковое название темы в разных частях книги. Эта проверка снята. Одинаковые элементы внутри одного списка по-прежнему выявляются. Число тем в главе, число текстов, примеров и слов не нормируются. Повторный разбор оправдан, если новая информация позволяет установить то, что было недоступно раньше.

### Где прежнего объяснения становится недостаточно

- **Артикль.** После первого знакомства с a и the читатель ещё не знает, как назвать конкретного переводчика, которого собеседник не знает. [Выбор артикля при первом и повторном упоминании в связном тексте](https://ropiro.github.io/english-studies/#chapter-article-context) разводят конкретность, единственность роли и доступность сведений слушателю. Далее добавляются слабые формы в звучащей речи и выбор между несколькими возможными участниками в абзаце.
- **Время и вид.** При одинаковом When I arrived продолжения they left, they were leaving и they had left задают разные отношения между событиями. После разбора форм [Восприятие временных отношений в устном повествовании](https://ropiro.github.io/english-studies/#chapter-heard-narrative) возникает другой вопрос. Насколько надёжно можно восстановить предысторию, если едва слышно ’d в I’d left?
- **Написание.** Конечная согласная, отдельная буква и целая графема требуют разных описаний. [Написание основы перед суффиксом](https://ropiro.github.io/english-studies/#chapter-stem) связывает ударение и написание при добавлении суффикса. Затем рассматриваются случаи quitting, equipped, developed, варианты focused и focussed. Апостроф требует уже грамматического различения притяжательной формы и множественного числа.
- **Чужая позиция.** Сначала нужно знать, кому принадлежит реплика, затем уметь различить рассказчика, автора цитаты и её интерпретатора. В конце курса [Сопоставление источников и проверка независимости свидетельств](https://ropiro.github.io/english-studies/#part-sources) требует установить, происходят ли свидетельства из независимых наблюдений.
- **Лексика общественной жизни.** Фразы inflation fell и prices fell различаются предметом утверждения. Этого нельзя понять из глагола fall в отдельности. В [Лексика образования, общественной жизни, науки и культуры](https://ropiro.github.io/english-studies/special.html#part-society) рассматриваются значения, сочетаемость и границы вывода. Предметная экономика, юриспруденция и деловые жанры останутся для второй страницы.

### Как растут требования к чтению и слуху

| Что уже известно | Что становится доступно | Где проявляется граница понимания |
|---|---|---|
| Основные формы имени и глагола | [Понимание устных и письменных сообщений](https://ropiro.github.io/english-studies/#part-first-reading) | Что меняет продолжение She’s… и какая часть реплики потеряна |
| Согласование, артикль, количество, вопрос и отрицание | [Повторное упоминание и пропуск слов в тексте и диалоге](https://ropiro.github.io/english-studies/#part-paragraph-dialogue) | Кого обозначает местоимение и на какой вопрос отвечают одним словом |
| Время, вид, модальность и залог | [Время и вид в письменном и устном повествовании](https://ropiro.github.io/english-studies/#part-retelling) | Когда произошло событие и когда о нём стало известно рассказчику |
| Вложение, условия и чужая речь | [Синтаксическая неоднозначность и авторство высказываний](https://ropiro.github.io/english-studies/#part-explanations) | Где заканчивается чужая оценка и чего касается поздняя оговорка |
| Жанр, отсылка, норма, разные голоса и варианты языка | [Смысловые связи в книге и публичной дискуссии](https://ropiro.github.io/english-studies/#part-extended-reception) | В какой редакции определён термин и как поправка к величине меняет прежний вывод |
| Понятие, атрибуция, доказательство | [Структура и язык научной статьи и монографии](https://ropiro.github.io/english-studies/#part-academic-reading), [Язык университетской лекции, семинара и преподавательского отзыва](https://ropiro.github.io/english-studies/#part-university) | Как соотносятся текст, иллюстрация, устное пояснение и независимые данные |

## Изменение по каждому английскому разделу

Показано число тем по постоянному идентификатору раздела. Перенос подраздела меняет два локальных счётчика. Знак изменения сам по себе ничего не говорит о потере содержания.

| Раздел | Было | Стало | Изменение |
|---|---:|---:|---:|
| [Введение в английский язык](https://ropiro.github.io/english-studies/#part-language) | 30 | 200 | +170 |
| [Письмо, строение слова и части речи](https://ropiro.github.io/english-studies/#part-units) | 41 | 155 | +114 |
| [Основы грамматики простого предложения](https://ropiro.github.io/english-studies/#part-early-grammar) | 35 | 201 | +166 |
| [Понимание устных и письменных сообщений](https://ropiro.github.io/english-studies/#part-first-reading) | 25 | 64 | +39 |
| [Акцент, фонема и варианты произношения](https://ropiro.github.io/english-studies/#part-pronounced) | 19 | 36 | +17 |
| [Транскрипция, акустика и артикуляция английских звуков](https://ropiro.github.io/english-studies/#part-sounds) | 84 | 127 | +43 |
| [Слог, ударение и ритм](https://ropiro.github.io/english-studies/#part-rhythm) | 39 | 73 | +34 |
| [Связная речь и интонация](https://ropiro.github.io/english-studies/#part-prosody) | 59 | 96 | +37 |
| [Восприятие и понимание устной речи](https://ropiro.github.io/english-studies/#part-listening) | 35 | 44 | +9 |
| [Буквенно-звуковые соответствия и правила чтения](https://ropiro.github.io/english-studies/#part-script) | 107 | 207 | +100 |
| [Орфографические правила и словарные написания](https://ropiro.github.io/english-studies/#part-spelling) | 52 | 110 | +58 |
| [Написание основ, окончаний и словообразовательных суффиксов](https://ropiro.github.io/english-studies/#part-morphemes) | 81 | 129 | +48 |
| [Лексическое значение слова и его описание в словаре](https://ropiro.github.io/english-studies/#part-lexicon) | 67 | 86 | +19 |
| [Способы словообразования и строение сложных слов](https://ropiro.github.io/english-studies/#part-formation) | 74 | 82 | +8 |
| [Словообразовательные семьи и пополнение английской лексики](https://ropiro.github.io/english-studies/#part-families) | 47 | 56 | +9 |
| [Лексическая сочетаемость и фразеология](https://ropiro.github.io/english-studies/#part-phraseology) | 62 | 100 | +38 |
| [Строение именной группы, исчисляемость и число существительного](https://ropiro.github.io/english-studies/#part-nouns) | 51 | 87 | +36 |
| [Артикли и другие определители](https://ropiro.github.io/english-studies/#part-determiners) | 61 | 108 | +47 |
| [Притяжательные конструкции, местоимения и отсылка в тексте](https://ropiro.github.io/english-studies/#part-reference-text) | 53 | 92 | +39 |
| [Числительные, количественные определители и единицы измерения](https://ropiro.github.io/english-studies/#part-quantifiers) | 55 | 106 | +51 |
| [Прилагательное в именной группе и в сказуемом](https://ropiro.github.io/english-studies/#part-description) | 20 | 50 | +30 |
| [Формы глагола и строение глагольной группы](https://ropiro.github.io/english-studies/#part-clause) | 41 | 113 | +72 |
| [Строение простого предложения](https://ropiro.github.io/english-studies/#part-sentence) | 47 | 109 | +62 |
| [Согласование и выбор вспомогательного глагола](https://ropiro.github.io/english-studies/#part-agreement) | 23 | 46 | +23 |
| [Предлоги, дополнения и обстоятельства](https://ropiro.github.io/english-studies/#part-relations) | 78 | 107 | +29 |
| [Наречие, степень признака и сравнение](https://ropiro.github.io/english-studies/#part-degrees) | 52 | 65 | +13 |
| [Типы предложений, вопросительные конструкции и отрицание](https://ropiro.github.io/english-studies/#part-utterance) | 51 | 77 | +26 |
| [Повторное упоминание и пропуск слов в тексте и диалоге](https://ropiro.github.io/english-studies/#part-paragraph-dialogue) | 0 | 23 | +23 |
| [Время и вид глагола, типы действий и состояний](https://ropiro.github.io/english-studies/#part-time) | 49 | 91 | +42 |
| [Прошедшее время и перфект](https://ropiro.github.io/english-studies/#part-past) | 69 | 128 | +59 |
| [Грамматические способы выражения будущего](https://ropiro.github.io/english-studies/#part-future-time) | 30 | 65 | +35 |
| [Модальность и наклонение](https://ropiro.github.io/english-studies/#part-modal) | 59 | 136 | +77 |
| [Страдательный залог и сложные глагольные формы](https://ropiro.github.io/english-studies/#part-passive) | 54 | 88 | +34 |
| [Значение глагола и роли участников события](https://ropiro.github.io/english-studies/#part-patterns) | 32 | 44 | +12 |
| [Время и вид в письменном и устном повествовании](https://ropiro.github.io/english-studies/#part-retelling) | 0 | 27 | +27 |
| [Сочинение, подчинение и изъяснительные придаточные](https://ropiro.github.io/english-studies/#part-structure) | 74 | 99 | +25 |
| [Относительные придаточные и их синтаксические функции](https://ropiro.github.io/english-studies/#part-relative) | 48 | 62 | +14 |
| [Инфинитив, форма на -ing и управление](https://ropiro.github.io/english-studies/#part-govern) | 79 | 96 | +17 |
| [Причастные и безглагольные обороты](https://ropiro.github.io/english-studies/#part-participle-reading) | 20 | 33 | +13 |
| [Время, причина, цель, следствие и сравнение в сложном предложении](https://ropiro.github.io/english-studies/#part-circumstances) | 37 | 53 | +16 |
| [Условные и уступительные конструкции](https://ropiro.github.io/english-studies/#part-conditional) | 44 | 60 | +16 |
| [Прямая и косвенная речь, цитирование и эллипсис](https://ropiro.github.io/english-studies/#part-reporting-speech) | 55 | 99 | +44 |
| [Синтаксическая неоднозначность и авторство высказываний](https://ropiro.github.io/english-studies/#part-explanations) | 0 | 25 | +25 |
| [Границы слов, дефис и апостроф](https://ropiro.github.io/english-studies/#part-word-boundaries) | 62 | 108 | +46 |
| [Варианты написания, прописные буквы, сокращения и числа](https://ropiro.github.io/english-studies/#part-written-forms) | 60 | 121 | +61 |
| [Синтаксис и пунктуация](https://ropiro.github.io/english-studies/#part-punctuation-system) | 68 | 131 | +63 |
| [Оформление прямой речи и цитат](https://ropiro.github.io/english-studies/#part-quotation) | 28 | 56 | +28 |
| [Порядок слов и информационная структура](https://ropiro.github.io/english-studies/#part-information-flow) | 52 | 56 | +4 |
| [Семантика предложения и прагматические выводы](https://ropiro.github.io/english-studies/#part-meaning) | 67 | 72 | +5 |
| [Средства связи между предложениями и абзацами](https://ropiro.github.io/english-studies/#part-discourse) | 39 | 85 | +46 |
| [Стратегии чтения и интерпретация текста](https://ropiro.github.io/english-studies/#part-reading-strategies) | 31 | 35 | +4 |
| [Язык инструкций, документов и справочных материалов](https://ropiro.github.io/english-studies/#part-documents) | 47 | 52 | +5 |
| [Грамматика спонтанной речи](https://ropiro.github.io/english-studies/#part-spoken) | 25 | 34 | +9 |
| [Речевые действия, структура диалога и вежливость](https://ropiro.github.io/english-studies/#part-interaction) | 57 | 72 | +15 |
| [Восприятие диалога, публичной речи и аудиовизуальных материалов](https://ropiro.github.io/english-studies/#part-audiovisual) | 55 | 59 | +4 |
| [Регистр, жанр и стиль](https://ropiro.github.io/english-studies/#part-registers) | 52 | 60 | +8 |
| [Структура повествования и интерпретация прозы](https://ropiro.github.io/english-studies/#part-reading) | 17 | 30 | +13 |
| [Авторская позиция и языковые средства оценки событий](https://ropiro.github.io/english-studies/#part-public-meaning) | 33 | 38 | +5 |
| [Смысловые связи в книге и публичной дискуссии](https://ropiro.github.io/english-studies/#part-extended-reception) | 0 | 23 | +23 |
| [История английской грамматики и лексики](https://ropiro.github.io/english-studies/#part-change) | 41 | 69 | +28 |
| [История английского произношения и орфографии](https://ropiro.github.io/english-studies/#part-historical-spelling) | 22 | 31 | +9 |
| [Разновидности английского и языковая норма](https://ropiro.github.io/english-studies/#part-usage) | 42 | 116 | +74 |
| [Лексика самочувствия, быта и досуга](https://ropiro.github.io/english-studies/special.html#part-physical) | 33 | 51 | +18 |
| [Лексика движения, физических свойств и изменений предмета](https://ropiro.github.io/english-studies/special.html#part-matter) | 48 | 52 | +4 |
| [Лексика жилья, транспорта, географии и природных явлений](https://ropiro.github.io/english-studies/special.html#part-environment) | 42 | 64 | +22 |
| [Лексика восприятия, мышления и оценки](https://ropiro.github.io/english-studies/special.html#part-thought) | 47 | 70 | +23 |
| [Лексика действий, отношений и общественных институтов](https://ropiro.github.io/english-studies/special.html#part-action) | 64 | 85 | +21 |
| [Лексика образования, общественной жизни, науки и культуры](https://ropiro.github.io/english-studies/special.html#part-society) | 0 | 131 | +131 |
| [Словари и корпусное исследование лексики](https://ropiro.github.io/english-studies/#part-evidence) | 54 | 72 | +18 |
| [Сопоставительная грамматика и лексика английского и русского языков](https://ropiro.github.io/english-studies/#part-contrast) | 47 | 105 | +58 |
| [Перевод, перефразирование и краткое изложение](https://ropiro.github.io/english-studies/#part-mediation) | 19 | 31 | +12 |
| [Понятия, определения и научная лексика](https://ropiro.github.io/english-studies/#part-concepts) | 30 | 43 | +13 |
| [Синтаксис научной прозы](https://ropiro.github.io/english-studies/#part-academic) | 50 | 59 | +9 |
| [Источники утверждений и авторская позиция в научном тексте](https://ropiro.github.io/english-studies/#part-stance) | 36 | 54 | +18 |
| [Научная аргументация и условия обоснованного вывода](https://ropiro.github.io/english-studies/#part-argument) | 66 | 79 | +13 |
| [Структура и язык научной статьи и монографии](https://ropiro.github.io/english-studies/#part-academic-reading) | 53 | 89 | +36 |
| [Язык университетской лекции, семинара и преподавательского отзыва](https://ropiro.github.io/english-studies/#part-university) | 33 | 58 | +25 |
| [Сопоставление источников и проверка независимости свидетельств](https://ropiro.github.io/english-studies/#part-sources) | 40 | 49 | +9 |
| **Итого** | 3 499 | 6 195 | +2 696 |

## Сверка с испанской программой по областям

Порядок строк соответствует второй испанской редакции. Числа в двух первых числовых столбцах сопоставлены по постоянному ключу испанского раздела. При перераспределении материала старый ключ сохранялся за одной из частей. Прочерк означает, что отдельной строки с этим ключом тогда не было. Например, история прежде находилась во вводной части. В английской колонке указаны места подробного рассмотрения. Один английский раздел может участвовать в нескольких сопоставлениях.

| Испанский раздел | 59ac0e2 | 61fb4af | Английские разделы | Что сопоставляется |
|---|---:|---:|---|---|
| Испанский язык и строение высказывания | 95 | 50 | [Введение в английский язык](https://ropiro.github.io/english-studies/#part-language), [Письмо, строение слова и части речи](https://ropiro.github.io/english-studies/#part-units) | От короткой фразы к высказыванию и языковому сообществу. Отдельная реплика, предложение и группа слов требуют разных границ. |
| Алфавит, звуки и чтение первых слов | 108 | 35 | [Письмо, строение слова и части речи](https://ropiro.github.io/english-studies/#part-units), [Буквенно-звуковые соответствия и правила чтения](https://ropiro.github.io/english-studies/#part-script) | От записи короткого сообщения к разграничению названия буквы, графемы и звучания. |
| Имя, глагол и основа предложения | 81 | 114 | [Основы грамматики простого предложения](https://ropiro.github.io/english-studies/#part-early-grammar), [Формы глагола и строение глагольной группы](https://ropiro.github.io/english-studies/#part-clause), [Строение простого предложения](https://ropiro.github.io/english-studies/#part-sentence), [Согласование и выбор вспомогательного глагола](https://ropiro.github.io/english-studies/#part-agreement) | Подлежащее, число, связка и первое знакомство с do. Позднее то же различие объясняет согласование и инверсию. |
| Чтение и понимание коротких фраз на слух | — | 34 | [Понимание устных и письменных сообщений](https://ropiro.github.io/english-studies/#part-first-reading) | Слово в коротком сообщении, два прочтения сокращения, недостающая часть телефонной реплики. |
| Гласные, согласные и слог | — | 92 | [Акцент, фонема и варианты произношения](https://ropiro.github.io/english-studies/#part-pronounced), [Транскрипция, акустика и артикуляция английских звуков](https://ropiro.github.io/english-studies/#part-sounds), [Слог, ударение и ритм](https://ropiro.github.io/english-studies/#part-rhythm) | Слуховые признаки гласных и согласных, слог и зависимость транскрипции от описываемого акцента. |
| Ударение, ритм и интонация | 56 | 57 | [Слог, ударение и ритм](https://ropiro.github.io/english-studies/#part-rhythm), [Связная речь и интонация](https://ropiro.github.io/english-studies/#part-prosody), [Восприятие и понимание устной речи](https://ropiro.github.io/english-studies/#part-listening) | От ударения в слове к выделению части высказывания, слабым формам и восстановлению границ. |
| Чтение и орфография испанского слова | 102 | 112 | [Буквенно-звуковые соответствия и правила чтения](https://ropiro.github.io/english-studies/#part-script), [Орфографические правила и словарные написания](https://ropiro.github.io/english-studies/#part-spelling), [Написание основ, окончаний и словообразовательных суффиксов](https://ropiro.github.io/english-studies/#part-morphemes) | От написания к чтению, затем обратная задача. Форма знакомой основы объясняет часть расхождений. |
| Значение слова и состав испанской лексики | 109 | 115 | [Лексическое значение слова и его описание в словаре](https://ropiro.github.io/english-studies/#part-lexicon), [Словообразовательные семьи и пополнение английской лексики](https://ropiro.github.io/english-studies/#part-families) | Различение значения, лексемы и словарной статьи. Источники и изменение состава лексики. |
| Существительное и именная группа | 139 | 159 | [Строение именной группы, исчисляемость и число существительного](https://ropiro.github.io/english-studies/#part-nouns), [Артикли и другие определители](https://ropiro.github.io/english-studies/#part-determiners), [Притяжательные конструкции, местоимения и отсылка в тексте](https://ropiro.github.io/english-studies/#part-reference-text), [Прилагательное в именной группе и в сказуемом](https://ropiro.github.io/english-studies/#part-description) | Число, исчисляемость, определённость, местоименная отсылка и область действия определения. |
| Количество, мера и сравнение | 71 | 77 | [Числительные, количественные определители и единицы измерения](https://ropiro.github.io/english-studies/#part-quantifiers), [Наречие, степень признака и сравнение](https://ropiro.github.io/english-studies/#part-degrees) | Числительные и меры, распределение между участниками и разные основания сравнения. |
| Строение слова и способы пополнения словаря | 122 | 128 | [Способы словообразования и строение сложных слов](https://ropiro.github.io/english-studies/#part-formation), [Словообразовательные семьи и пополнение английской лексики](https://ropiro.github.io/english-studies/#part-families) | Образование слова, переход между классами, продуктивность и пределы предсказуемости значения. |
| Предлоги, дополнения и местоимения при глаголе | 153 | 180 | [Предлоги, дополнения и обстоятельства](https://ropiro.github.io/english-studies/#part-relations), [Притяжательные конструкции, местоимения и отсылка в тексте](https://ropiro.github.io/english-studies/#part-reference-text), [Строение простого предложения](https://ropiro.github.io/english-studies/#part-sentence) | Предлог и частица, именная группа после предлога, форма местоимения и обязательность дополнения. |
| Конструкции с se и способы описания события | 41 | 47 | [Значение глагола и роли участников события](https://ropiro.github.io/english-studies/#part-patterns), [Страдательный залог и сложные глагольные формы](https://ropiro.github.io/english-studies/#part-passive), [Притяжательные конструкции, местоимения и отсылка в тексте](https://ropiro.github.io/english-studies/#part-reference-text) | У испанского se нет единого английского соответствия. Изменение состояния, возвратность, взаимность и невыраженный деятель разбираются по отдельности. |
| Человек, повседневная жизнь и окружающий мир | 95 | 95 | [Лексика самочувствия, быта и досуга](https://ropiro.github.io/english-studies/special.html#part-physical), [Лексика движения, физических свойств и изменений предмета](https://ropiro.github.io/english-studies/special.html#part-matter), [Лексика жилья, транспорта, географии и природных явлений](https://ropiro.github.io/english-studies/special.html#part-environment) | Тело, предметы, движение и среда. В английском эти поля сопоставляются после введения глагольных конструкций. |
| Строение и смысл простого высказывания | 131 | 150 | [Строение простого предложения](https://ropiro.github.io/english-studies/#part-sentence), [Типы предложений, вопросительные конструкции и отрицание](https://ropiro.github.io/english-studies/#part-utterance), [Согласование и выбор вспомогательного глагола](https://ropiro.github.io/english-studies/#part-agreement) | Порядок слов, тип сообщения, отрицание и вопрос. Выбор вспомогательного глагола в кратком ответе. |
| Чтение абзаца и понимание диалога на слух | — | 37 | [Повторное упоминание и пропуск слов в тексте и диалоге](https://ropiro.github.io/english-studies/#part-paragraph-dialogue) | Несколько возможных адресатов одного местоимения и опущенный смысл в ответе. |
| Спряжение и значения настоящего времени | 59 | 69 | [Формы глагола и строение глагольной группы](https://ropiro.github.io/english-studies/#part-clause), [Согласование и выбор вспомогательного глагола](https://ropiro.github.io/english-studies/#part-agreement), [Время и вид глагола, типы действий и состояний](https://ropiro.github.io/english-studies/#part-time) | Число личных форм в английском меньше. Нагрузка переносится на согласование, вспомогательный глагол, тип события и вид. |
| Инфинитив, герундий, причастие и сочетания глаголов | 113 | 118 | [Инфинитив, форма на -ing и управление](https://ropiro.github.io/english-studies/#part-govern), [Причастные и безглагольные обороты](https://ropiro.github.io/english-studies/#part-participle-reading), [Страдательный залог и сложные глагольные формы](https://ropiro.github.io/english-studies/#part-passive) | Зависимый инфинитив, формы на -ing, причастия, выбор исполнителя и состав сложной формы. |
| Прошедшие времена и последовательность событий | 78 | 91 | [Прошедшее время и перфект](https://ropiro.github.io/english-studies/#part-past), [Время и вид в письменном и устном повествовании](https://ropiro.github.io/english-studies/#part-retelling) | Предшествование, фон, временная точка отсчёта и протяжённость интервала. |
| Будущее время, условные формы и предположение | 43 | 45 | [Грамматические способы выражения будущего](https://ropiro.github.io/english-studies/#part-future-time), [Модальность и наклонение](https://ropiro.github.io/english-studies/#part-modal), [Условные и уступительные конструкции](https://ropiro.github.io/english-studies/#part-conditional) | План, расписание, прогноз, предположение и условная зависимость разведены по функциям. |
| Письменный и устный рассказ о прошлом | — | 42 | [Время и вид в письменном и устном повествовании](https://ropiro.github.io/english-studies/#part-retelling) | Относительная дата в пересланном письме, поздний комментарий рассказчика и поправки к хронологии на слух. |
| Сочинение и подчинение в сложном предложении | — | 61 | [Сочинение, подчинение и изъяснительные придаточные](https://ropiro.github.io/english-studies/#part-structure) | Граница сочинённых частей, вложение, вставка, присоединение и общая часть нескольких конструкций. |
| Наклонение и побуждение | 62 | 66 | [Модальность и наклонение](https://ropiro.github.io/english-studies/#part-modal), [Типы предложений, вопросительные конструкции и отрицание](https://ropiro.github.io/english-studies/#part-utterance) | Побуждение, воля, требование, косвенное смягчение, сослагательные формы английского. |
| Зависимое сообщение, оценка и косвенный вопрос | 104 | 61 | [Сочинение, подчинение и изъяснительные придаточные](https://ropiro.github.io/english-studies/#part-structure), [Прямая и косвенная речь, цитирование и эллипсис](https://ropiro.github.io/english-studies/#part-reporting-speech) | Зависимое утверждение, вопрос о содержании, порядок слов и смысл вводящего глагола. |
| Относительные конструкции и определение предмета | 53 | 68 | [Относительные придаточные и их синтаксические функции](https://ropiro.github.io/english-studies/#part-relative), [Прилагательное в именной группе и в сказуемом](https://ropiro.github.io/english-studies/#part-description) | Главное существительное, границы определения, пропуск относительного элемента и дистанция до зависимого места. |
| Время, причина, цель, следствие и сравнение в сложном предложении | 71 | 73 | [Время, причина, цель, следствие и сравнение в сложном предложении](https://ropiro.github.io/english-studies/#part-circumstances) | От временной связи к причинной, различение намерения и результата, неполное сравнение. |
| Условия и уступка | 52 | 64 | [Условные и уступительные конструкции](https://ropiro.github.io/english-studies/#part-conditional) | Реальность и гипотетичность, условие и исключение, уступка и её границы. |
| Синтаксис пересказа и сложного высказывания | 45 | 46 | [Прямая и косвенная речь, цитирование и эллипсис](https://ropiro.github.io/english-studies/#part-reporting-speech) | Согласование времён, смена точки отсчёта и участника, восстановление опущенной части. |
| Чтение и понимание развёрнутой речи на слух | — | 48 | [Синтаксическая неоднозначность и авторство высказываний](https://ropiro.github.io/english-studies/#part-explanations) | Отложенный разбор, приписывание оценки одному из нескольких голосов, вставки и прерванный ответ. |
| Грамматические основания испанской орфографии | 70 | 77 | [Написание основ, окончаний и словообразовательных суффиксов](https://ropiro.github.io/english-studies/#part-morphemes), [Границы слов, дефис и апостроф](https://ropiro.github.io/english-studies/#part-word-boundaries) | Границы корня и аффикса, удвоение, апостроф, дефис и раздельное написание. |
| Имена, сокращения, числа и условные обозначения | 74 | 82 | [Варианты написания, прописные буквы, сокращения и числа](https://ropiro.github.io/english-studies/#part-written-forms) | Регистр букв, имя, условное обозначение, различия в записи дат и чисел. |
| Синтаксис и пунктуация | 89 | 95 | [Синтаксис и пунктуация](https://ropiro.github.io/english-studies/#part-punctuation-system), [Оформление прямой речи и цитат](https://ropiro.github.io/english-studies/#part-quotation) | Запятая на границе частей предложения, ограничительное определение и сохранность смысла цитаты. |
| Лексическое значение и грамматическая конструкция | 86 | 86 | [Значение глагола и роли участников события](https://ropiro.github.io/english-studies/#part-patterns), [Инфинитив, форма на -ing и управление](https://ropiro.github.io/english-studies/#part-govern), [Способы словообразования и строение сложных слов](https://ropiro.github.io/english-studies/#part-formation), [Лексическая сочетаемость и фразеология](https://ropiro.github.io/english-studies/#part-phraseology) | Изменение значения при смене конструкции. Те же отношения при переходе от глагола к имени. |
| Сочетаемость и фразеология | 45 | 53 | [Лексическая сочетаемость и фразеология](https://ropiro.github.io/english-studies/#part-phraseology) | Сочетаемость, глагол с частицей, устойчивое выражение, степень свободы замены. |
| Лексика восприятия, мышления и оценки | 74 | 74 | [Лексика восприятия, мышления и оценки](https://ropiro.github.io/english-studies/special.html#part-thought) | Различия между восприятием, знанием, уверенностью и оценкой в выборе слова. |
| Лексика событий, действий и общественных отношений | 101 | 105 | [Лексика действий, отношений и общественных институтов](https://ropiro.github.io/english-studies/special.html#part-action) | Решение и намерение, личная связь, распределение ответственности, полномочия и ресурсы. |
| Лексика образования, общественной жизни, науки и культуры | 107 | 115 | [Лексика образования, общественной жизни, науки и культуры](https://ropiro.github.io/english-studies/special.html#part-society) | Отдельная линия общей лексики образования, общественной жизни, медиа, науки и культуры. |
| Словари и корпусное описание испанской лексики | 73 | 77 | [Словари и корпусное исследование лексики](https://ropiro.github.io/english-studies/#part-evidence) | Словарь и наблюдение за употреблением. Устойчивость сочетания, частотность, жанр и состав корпуса. |
| Порядок слов и распределение информации | 73 | 76 | [Порядок слов и информационная структура](https://ropiro.github.io/english-studies/#part-information-flow), [Связная речь и интонация](https://ropiro.github.io/english-studies/#part-prosody) | Грамматический порядок, интонационный фокус, вынесение, выделительные конструкции и выбор между ними. |
| Значение высказывания в контексте | 94 | 94 | [Семантика предложения и прагматические выводы](https://ropiro.github.io/english-studies/#part-meaning) | Содержание высказывания, подразумеваемое знание и вывод, который можно отменить продолжением. |
| Устройство разговора и отношения между собеседниками | 79 | 87 | [Грамматика спонтанной речи](https://ropiro.github.io/english-studies/#part-spoken), [Речевые действия, структура диалога и вежливость](https://ropiro.github.io/english-studies/#part-interaction), [Восприятие диалога, публичной речи и аудиовизуальных материалов](https://ropiro.github.io/english-studies/#part-audiovisual) | Как строится реплика, где возникает очередь ответа и каким образом собеседники уточняют понятое. |
| Связность и смысловая организация текста | 110 | 124 | [Средства связи между предложениями и абзацами](https://ropiro.github.io/english-studies/#part-discourse), [Стратегии чтения и интерпретация текста](https://ropiro.github.io/english-studies/#part-reading-strategies), [Язык инструкций, документов и справочных материалов](https://ropiro.github.io/english-studies/#part-documents), [Структура повествования и интерпретация прозы](https://ropiro.github.io/english-studies/#part-reading) | Сначала связь нескольких предложений, затем структура документа и развитие мысли на протяжении книги. |
| Регистры речи и жанры текста | 62 | 64 | [Регистр, жанр и стиль](https://ropiro.github.io/english-studies/#part-registers), [Авторская позиция и языковые средства оценки событий](https://ropiro.github.io/english-studies/#part-public-meaning) | Форма речи, степень близости, жанр, способ называть событие и распределять ответственность. |
| История испанского языка и его носители | — | 53 | [Введение в английский язык](https://ropiro.github.io/english-studies/#part-language), [История английской грамматики и лексики](https://ropiro.github.io/english-studies/#part-change), [История английского произношения и орфографии](https://ropiro.github.io/english-studies/#part-historical-spelling) | Происхождение английского предшествует объяснению конкретных изменений грамматики и написаний. |
| Региональные различия и нормы употребления | 99 | 99 | [Разновидности английского и языковая норма](https://ropiro.github.io/english-studies/#part-usage), [Транскрипция, акустика и артикуляция английских звуков](https://ropiro.github.io/english-studies/#part-sounds) | Социальная и региональная вариативность, устойчивые нормы и произносительные различия. |
| Испанский и русский языки в сопоставлении | 98 | 100 | [Сопоставительная грамматика и лексика английского и русского языков](https://ropiro.github.io/english-studies/#part-contrast), [Перевод, перефразирование и краткое изложение](https://ropiro.github.io/english-studies/#part-mediation) | Сопоставление отсылки, вида, порядка слов и способов передачи смысла между языками. |
| Длительное чтение и понимание выступлений на слух | — | 63 | [Смысловые связи в книге и публичной дискуссии](https://ropiro.github.io/english-studies/#part-extended-reception) | Отдалённая отсылка в книге, изменения между редакциями, поправка к данным по ходу обсуждения. |
| Понятие, определение и классификация | 53 | 54 | [Понятия, определения и научная лексика](https://ropiro.github.io/english-studies/#part-concepts), [Синтаксис научной прозы](https://ropiro.github.io/english-studies/#part-academic) | Как вводится понятие, что считается определением, как отношения между понятиями выражаются в именной группе. |
| Авторская позиция и степень уверенности | 57 | 59 | [Источники утверждений и авторская позиция в научном тексте](https://ropiro.github.io/english-studies/#part-stance) | Чья это оценка, насколько она категорична и какие данные названы в её поддержку. |
| Аргументация и границы вывода | 61 | 64 | [Научная аргументация и условия обоснованного вывода](https://ropiro.github.io/english-studies/#part-argument) | Неявное допущение, основание сравнения, предел обобщения и переход к выводу. |
| Понимание научных текстов и устной академической речи | 83 | 88 | [Структура и язык научной статьи и монографии](https://ropiro.github.io/english-studies/#part-academic-reading), [Язык университетской лекции, семинара и преподавательского отзыва](https://ropiro.github.io/english-studies/#part-university), [Сопоставление источников и проверка независимости свидетельств](https://ropiro.github.io/english-studies/#part-sources) | Чтение научного исследования, понимание лекции и дискуссии, сопоставление разных источников. |

## Основания решений и границы сверки

- Описание грамматики соотнесено с [двадцатью главами Cambridge Grammar of the English Language](COVERAGE.md), частные случаи сопоставлены с [Cambridge English Grammar Today](https://dictionary.cambridge.org/grammar/british-grammar/past-simple-or-past-continuous). Трудность различения определённости и конкретности у изучающих английский описывают [Ionin, Ko и Wexler](https://doi.org/10.1207/s15327817la1201_2).
- Для письма использованы [Brooks](https://www.openbookpublishers.com/books/10.11647/obp.0053), [канадское описание удвоения согласных](https://our-languages.canada.ca/en/writing-tips-plus/spelling-final-consonants-doubled-before-a-suffix) и [австралийское руководство по пунктуации](https://www.stylemanual.gov.au/grammar-punctuation-and-conventions/punctuation). Указания одного издателя нельзя считать общей нормой всех разновидностей языка.
- При проектировании восприятия речи использовано различение распознавания сигнала и построения смысла у [John Field](https://www.cambridge.org/core/books/abs/listening-in-the-language-classroom/input-and-context/EF07C91B6668C9392D59000FED7C1D06). Для чтения учтён переход от узнавания слова к представлению о целом тексте и сопоставлению текстов в [модели Khalifa и Weir](https://www.cambridgeenglish.org/es/Images/735975-cest-general-reading.pdf#page=3).
- Для академического языка использованы [Manchester Academic Phrasebank](https://www.phrasebank.manchester.ac.uk/using-cautious-language/), [Harvard College Writing Center](https://writingcenter.fas.harvard.edu/counterargument) и [корпуса университетской речи и письма Мичиганского университета](https://lsa.umich.edu/eli/language-resources/micase-micusp.html).

Конкретная последовательность — редакционное решение. Эти источники не предписывают единственный порядок и не гарантируют результат. Оценивать качество объяснений, реальное понимание незнакомого текста и перенос на самостоятельную речь можно будет по мере появления глав, записей и второй страницы.
