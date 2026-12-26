# Порядок изучения и границы открытых глав

[Правила для авторов](PROMPTS.md) · [Программа](program.json) · [Цели разделов](goals.json) · [Вопросы подразделов](focus.json)

## Что видит читатель

Главная начинается с программы. Название раздела открывает его страницу, название готового подраздела — соответствующий фрагмент теории. Служебные цели и вопросы редактора остаются в исходных материалах. Место чтения доступно в меню.

На обеих страницах переходы соединяют теорию с разбором того же вопроса. По умолчанию граница проходит по подразделу. В reader.mjs функция courseBlocks объединяет соседние подразделы одной главы, когда начальный разбор требует понятий из следующего подраздела. После разбора открывается следующая теория, на границе готового текста — соответствующее место программы. Ближайшая готовая глава после пропуска доступна из программы. Появление соседней рукописи не расширяет прежний блок. [История грамматического блока](GRAMMAR.md).

## Почему теория идёт первой

Дедуктивный порядок выбран по требованию читателя. Сначала устанавливаются определения, система классов, отношения, условия, ограничения и случаи, в которых нужны сведения о конкретной единице. Разборы используют уже введённые категории. Объём зависит от предмета и числа предпосылок. Количество глав в начале определяется взаимозависимостью этих рукописей. Для новых разделов его нельзя переносить автоматически.

Понятие предлога необходимо при обсуждении отношений между словами. В теории единиц достаточно установить, что у группы есть главное слово. В теории частей речи требуется уже обосновать, как устроена предложная группа, чем её внутренние связи отличаются от внешних, когда предлог выбран по смыслу и когда его требует другое слово. Разбор конкретной фразы, содержащей предлог, появляется после этих объяснений. Порядок не предполагает, что по вводной главе можно предсказать все индивидуальные сочетания всех слов.

| Последовательность | Что устанавливается в теории | Что требует отдельного разбора |
|---|---|---|
| Язык и речь | Система, употребление, норма, изменение и разновидности | Исторические свидетельства, корпусное сравнение, сопоставление редакционных норм |
| Лексика и грамматика | Состав знания слова, значение, грамматическая категория и функция | Анализ конкретных выражений и неоднозначности перевода |
| Устная и письменная речь | Устройство сигнала и записи, ударение, редукция, границы восстановления | Прослушивание реализаций и разбор стенограммы |
| Единицы | Основания выделения, шесть областей и 23 позиции в принятой модели | Подсчёт единиц на одном и том же материале |
| Графика | Знак, регистр, алфавит, принципы чтения, границы написаний | Сопоставление начертаний и чтения отдельных слов |
| Слово | Границы, лексема, словоформа, морфема, словообразование | Сопоставление совпадающих форм и разбор строения слов |
| Части речи | Классы, определители и артикли, местоимения, предлоги, союзы, вспомогательные глаголы, строение и границы групп | Первое последовательное применение всей системы |
| Предложение | Предикация, валентность, семь моделей, личные и неличные части | Определение границ, восстановление опущенных связей |
| Позиция и подлежащее | Вложение, согласование, падеж, пространственное управление | Выбор структуры при сопоставлении чтений |
| Имя | Счёт, определённость, отсылка, число | Смена способа представления предмета |
| Глагол | Временные ориентиры, вид, залог, модальность | Разные выводы о завершённости и обязательности |
| Полярность | Вопрос, отрицание, краткий ответ, сокращения | Восстановление опущенного содержания и области отрицания |
| Функции и роли | Валентность, способы выражения и подсчёта участников | Смена конструкции и доступные выводы о событии |
| Цитирование | Источник, точка отсчёта, степень дословности и атрибуция | Датировка и сопоставление свидетельств |

## Методические и предметные ориентиры

- [British Council, Deductive approach](https://www.teachingenglish.org.uk/professional-development/teachers/teaching-knowledge-database/d-h/deductive-approach?page=1) описывает переход от правила к применению. Разделение двух начальных разделов на теорию и разборы — решение этого курса. Сравнительного вывода о превосходстве именно такой длины последовательности источник не даёт.
- [Carnegie Mellon, Learning Objectives](https://www.cmu.edu/teaching/designteach/design/learningobjectives.html) и [Course Content & Schedule](https://www.cmu.edu/teaching/designteach/design/contentschedule.html) использованы для различения общей цели, необходимых знаний и конкретного результата работы с материалом.
- [NSW Centre for Education Statistics and Evaluation](https://education.nsw.gov.au/about-us/education-data-and-research/cese/publications/practical-guides-for-educators/cognitive-load-theory-in-practice) даёт основания проверять доступность исходных знаний, явность объяснения и лишние требования к памяти. Методические указания по практическим заданиям в теоретическую часть не переносились.
- [Cambridge English Grammar Today, Articles](https://dictionary.cambridge.org/grammar/british-grammar/articles), [Determiners](https://dictionary.cambridge.org/grammar/british-grammar/determiners-the-my-some-this), [Prepositions](https://dictionary.cambridge.org/grammar/british-grammar/prepositions_2), [Phrasal verbs](https://dictionary.cambridge.org/grammar/british-grammar/phrasal-verbs), [To](https://dictionary.cambridge.org/grammar/british-grammar/to) и [In spite of and despite](https://dictionary.cambridge.org/grammar/british-grammar/in-spite-of-and-despite) служат ориентирами для описания основных форм, сочетаемости и ограничений на перемещение.
- [Essentials of Linguistics, Events, Participants and Thematic Roles](https://pressbooks.pub/essentialsoflinguistics/chapter/9-3-events-participants-and-thematic-roles/), [Cambridge, Objects](https://dictionary.cambridge.org/grammar/british-grammar/objects) и [Reported speech](https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech) использованы для разграничения грамматической формы, функции, роли и отсылки.

## Итоги редакторской проверки

- Из вводных объяснений удалены преждевременные разборы конкретных форм согласования и безударного произношения. Частные случаи сохранены в рукописях разборов.
- Правила выбора артикля перенесены из описания графики и членения звуковой цепочки в грамматику. Происхождение формы и современный выбор разделены. Исчисляемость и число связаны.
- Уточнены различия между выносом предлога, сохранением предлога в исходной позиции и предложным пассивом, между частицей и предлогом. Расширены объяснения непространственных отношений.
- Отдельное чтение с позиции конспектирующего выявило, что первое определение для записи стояло до объяснения его компонентов. Исправлен порядок. В классификации единиц указаны основание и условность общего числа.
- Названия в девяти открытых главах пересмотрены с учётом последовательности. В программе уточнены 76 наименований тем и добавлены 17 позиций по грамматике. На этом этапе в программе было 6 023 темы.
- В теоретической части оставлены полные ряды единиц, таблицы и озвученные названия букв. Сопоставления слов, фраз и произношений находятся в разборах. Дополнительные материалы редактора доступны в [INTRODUCTION.md](INTRODUCTION.md) и [UNITS.md](UNITS.md).

Сборка проверяет соответствие двух рукописей оглавлению, структуру пометок, адреса и порядок переходов. Проверка содержания остаётся отдельной редакторской работой. Эти проверки не заменяют наблюдения за тем, что читатель понял и усвоил.

## Проверка последовательности после первого разделения рукописей

На следующем этапе проверены девять пар рукописей, в том числе разделы об участниках события и о цитировании. С учётом дополнений в программе 6 073 темы и 1 460 подразделов. В начальных разделах 223 и 155 тем соответственно. Название в оглавлении не означает, что тема доступна для чтения.

- В начале курса определены стандарт, контекст, фонетические и грамматические понятия до первого содержательного использования. Введены понятия связки, личной формы, предикации, оператора и согласования. Перед анализом потока речи разобраны артикуляция и образование звука.
- При первом обращении к *be* направление анализа идёт от подлежащего к личной форме. При повторном обращении — от пяти форм к двенадцати сочетаниям лица, числа и времени. Выделены случаи недостаточности грамматической информации. В главе о классах слов изучается совместимость глагольных позиций. Повторную таблицу на соседних страницах исключили.
- У букв порядок иной. Сначала даются обозначения и общие условия. Затем показаны самостоятельные функции каждой буквы, её взаимодействие с другими буквами и зависимость от границ основы, ударения и традиции письма. В теории нет списка слов для угадывания. В разборах решение объясняется на целых словах и формах. Набор условий охватывает основные соответствия, редкие варианты отдельных лексем проверяют по словарю.
- Сверка конспектируемых формулировок выявила ссылки на таблицы без самих правил. Правила выбора артикля, произношения окончаний и подсчёта единиц записаны вместе с ограничениями. Внесена недостающая теория сокращений перед разбором их неоднозначности. Устранены расхождения в описании *-ies*.
- В теории референции и косвенной речи уточнены отсылка ко времени, формальное дополнение, синтаксис вопроса и условия. В разборе рукописи Уоллеса разграничены чтения местоимения. Разбор конструкции существования в главе о ролях заменён переходом к соответствующей части программы.

### Материалы для предметной сверки

- G. Brooks, [Dictionary of the British English Spelling System](https://www.openbookpublishers.com/books/10.11647/obp.0053), разделы 3, 6, 9–11. Для произношения использованы [обозначения Cambridge](https://dictionary.cambridge.org/help/phonetics.html) и словарные статьи, включая [autumnal](https://dictionary.cambridge.org/pronunciation/english/autumnal), [finger](https://dictionary.cambridge.org/pronunciation/english/finger) и [singer](https://dictionary.cambridge.org/pronunciation/english/singer).
- [Essentials of Linguistics, Speech Articulators](https://pressbooks.pub/essentialsoflinguistics2cl/chapter/3-2-speech-articulators/), [Phonemes and contrast](https://pressbooks.pub/essentialsoflinguistics/chapter/4-2-phonemes-and-contrast/), [Allomorphy](https://pressbooks.pub/essentialsoflinguistics2cl/chapter/allomorphy/).
- [British Council, Verb phrases](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/verb-phrases), [Pullum, English Grammar](https://pullum.ppls.ed.ac.uk/grammar/overview.html), [Cambridge, Contractions](https://dictionary.cambridge.org/grammar/british-grammar/contractions), [Verb forms](https://dictionary.cambridge.org/grammar/british-grammar/verb-forms), [Subject–verb agreement](https://dictionary.cambridge.org/grammar/british-grammar/subject-verb-agreement).
- [Cambridge, If or whether](https://dictionary.cambridge.org/grammar/british-grammar/if-or-whether), [It](https://dictionary.cambridge.org/grammar/british-grammar/it), [Say or tell](https://dictionary.cambridge.org/grammar/british-grammar/say-or-tell), [Stanford Encyclopedia of Philosophy, Anaphora](https://plato.stanford.edu/entries/anaphora/).

## Сверка при переходе к разбору каждого вопроса

Из сопоставления с пятью томами под редакцией В. Д. Аракина перенесены три принципа. В первой части на знакомом материале согласуются грамматика и письмо (study и studies). По образцу смены задачи чтения во второй и третьей частях исходное сообщение о закрытии вновь читается для определения границы оборота. Работа с позицией автора в старших томах получает здесь практическое продолжение в различении оценки и факта, исходного сообщения и просьбы к организатору. Основание — предоставленный сравнительный обзор, без переноса текстов учебников. Связь со звуком в базовой грамматике ещё требует записей.

- [Cambridge, Relative clauses](https://dictionary.cambridge.org/grammar/british-grammar/relative-clauses-defining-and-non-defining) и [Mt. San Antonio College Writing Center, Subject Verb Agreement, с. 5](https://www.mtsac.edu/writingcenter/dlas/subject_verb_agreement_dla_12-17-18.pdf#page=5). Для доли сначала устанавливаем наличие отдельного подлежащего в придаточном и границу уточнения, затем определяем предмет количественной характеристики. [Eurostat, Percentage change](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3APercentage_change) — различие баз сравнения.
- Cambridge English Grammar Today — [Only](https://dictionary.cambridge.org/grammar/british-grammar/only), [Do](https://dictionary.cambridge.org/grammar/british-grammar/do), [Questions: wh-questions](https://dictionary.cambridge.org/grammar/british-grammar/questions-wh). Различаем фокус, вспомогательный глагол и функцию вопросительной группы. [Произношение glass](https://dictionary.cambridge.org/us/pronunciation/english/glass) — два словарных образца.

### Лексическое значение и контекст

- [Essentials of Linguistics, гл. 10, итог о прототипах и границах категорий](https://pressbooks.pub/essentialsoflinguistics/chapter/summary-9/). Различаем типичность и принадлежность. В [cup](https://dictionary.cambridge.org/dictionary/english/cup), [mug](https://dictionary.cambridge.org/dictionary/english/mug), [glass](https://dictionary.cambridge.org/dictionary/english/glass) у Cambridge важны оговорки о характерных признаках. Широкое *cup* в определении *mug* допускает противопоставление в ситуации выбора.
- Cambridge [heavy traffic](https://dictionary.cambridge.org/dictionary/english/heavy-traffic), [heavy rain](https://dictionary.cambridge.org/pl/example/english/heavy-rain), [review](https://dictionary.cambridge.org/dictionary/english/review). Независимо меняем шкалу оценки, класс сравнения и цель действия.
- Cambridge, English Grammar Today, [Phrasal verbs and multi-word verbs](https://dictionary.cambridge.org/grammar/british-grammar/phrasal-verbs-and-multi-word-verbs), статьи [look up](https://dictionary.cambridge.org/dictionary/english/look-up), [for good](https://dictionary.cambridge.org/dictionary/english/for-good), [by no means](https://dictionary.cambridge.org/dictionary/english/by-no-means). Перестановка — ограниченная проверка для отделяемой частицы, не критерий идиоматичности.
- Cambridge [room](https://dictionary.cambridge.org/dictionary/english/room), [arm](https://dictionary.cambridge.org/dictionary/english/arm), [foot](https://dictionary.cambridge.org/dictionary/english/foot), [accurate](https://dictionary.cambridge.org/dictionary/english/accurate), [actual](https://dictionary.cambridge.org/dictionary/english/actual). Британские транскрипции двух прилагательных сверены с разделом Pronunciation. Возврат от отрицания к основаниям для вывода в редактуре деловой записки.

### body-words

- [British Council, Possessives: adjectives](https://learnenglish.britishcouncil.org/comment/162545) и [Cambridge, take someone by the hand](https://dictionary.cambridge.org/us/dictionary/english/take-by-the-hand), [foot](https://dictionary.cambridge.org/dictionary/english/foot), [on foot](https://dictionary.cambridge.org/dictionary/english/on-foot). Принадлежность в именной группе, контакт с человеком, способ передвижения и опора.
- Cambridge Dictionary — [hurt](https://dictionary.cambridge.org/dictionary/english/hurt), [ache](https://dictionary.cambridge.org/us/dictionary/english/ache), [sore](https://dictionary.cambridge.org/dictionary/english/sore), [cold](https://dictionary.cambridge.org/dictionary/english/cold), [recovery](https://dictionary.cambridge.org/dictionary/english/recovery), [dizzy](https://dictionary.cambridge.org/dictionary/english/dizzy). Разграничены конструкция, характер ощущения, изменение состояния и достигнутый результат.
- [Cambridge, English Grammar Today, Ill or sick?](https://dictionary.cambridge.org/uk/grammar/british-grammar/sick-ill) вместе с [американской статьёй sick](https://dictionary.cambridge.org/us/dictionary/english/sick). Вместо однозначного перевода по региону в диалоге предусмотрено прямое уточнение.
- [WWL Teaching Hospitals NHS, Leaving Hospital](https://www.wwl.nhs.uk/leaving-hospital) — язык выписки и дальнейшего наблюдения. [University of Utah Writing Center, Paraphrasing and Summarizing](https://writingcenter.utah.edu/writing-resources/paraphrasing-summarizing.php) — сохранение содержания при смене формулировки. В авторском рабочем письме разграничены сведения источника и добавленная просьба.
