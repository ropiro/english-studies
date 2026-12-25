# English Studies

[Открыть курс](https://ropiro.github.io/english-studies/) · [Диагностика](https://ropiro.github.io/english-studies/#test) · [Программа](https://ropiro.github.io/english-studies/#plan/0) · [Как заниматься](https://ropiro.github.io/english-studies/#about)

Курс английского для взрослых. Начальная ступень рассчитана на человека, который уже общается по-английски, но часто сомневается в грамматике. Долгосрочный ориентир — академическое письмо, свободный разговор и точность на уровне C2 в разных ситуациях. Это авторская программа. Прохождение сайта само по себе не подтверждает уровень CEFR.

## Первое занятие

1. Сравните [две реплики на совещании](https://ropiro.github.io/english-studies/#study/0/0). Что сотрудник делает сам? За что отвечает? Что ещё предстоит выяснить?
2. Откройте [разбор](https://ropiro.github.io/english-studies/#study/0/1). Если трудно построить фразу, пройдите [порядок слов и be](https://ropiro.github.io/english-studies/#lesson/0/0) с чтением, аудированием и упражнениями.
3. [Напишите свой ответ](https://ropiro.github.io/english-studies/#study/0/2). После сверки с образцом сделайте вторую версию. Сравните их и повторите устно без текста.
4. Выполните [новую задачу](https://ropiro.github.io/english-studies/#study/0/3) и оцените результат по трём условиям. В [повторении](https://ropiro.github.io/english-studies/#review) вас ждут следующие задачи через 1, 3 и 7 дней после удачных попыток. Интервалы выбраны для этого курса.

## Что внутри

| Раздел | Содержание |
| --- | --- |
| [Программа](https://ropiro.github.io/english-studies/#plan/0/0) | 5 ступеней от B1 до C2, включая промежуточную B1+, 40 модулей, 200 тем, 5 проектов |
| [Занятия](https://ropiro.github.io/english-studies/#study/0/0) | 40 пар английских реплик, объяснения к 120 вариантам ответа, применение в речи, независимая задача и повторение в каждом модуле |
| [Основы B1](https://ropiro.github.io/english-studies/#lesson/0/0) | 8 подробных уроков, 88 упражнений с проверкой, 8 отдельных заданий к записям British Council |
| [Язык и смысл](https://ropiro.github.io/english-studies/#language) | 8 разборов того, как на понимание влияют ситуация, ударение, выбор слов, грамматическая конструкция и адресат |
| [Семинары](https://ropiro.github.io/english-studies/#seminars) | 10 семинаров с 20 авторскими текстами для сопоставления, ссылками на источники, письменной работой и устной защитой |
| [Книги и лекции](https://ropiro.github.io/english-studies/#library) | 20 материалов для самостоятельной работы с фрагментами, вопросами и читательским дневником |
| [Разговоры и кейсы](https://ropiro.github.io/english-studies/#cases) | 15 диалоговых задач с изменением обстоятельств |
| [Препромпты](https://ropiro.github.io/english-studies/#prompts) | 23 шаблона, сборка инструкции к выбранному модулю и загрузка программы в Markdown |

В плане каждого модуля пять тем по четыре шага. Всего это **800 конкретных целей для углубления** с отметками и препромптами. Полные лекции для каждого шага в сайт не встроены. Инструкцию можно отредактировать и вручную перенести в чат. Открытое письмо и устную речь учащийся сверяет с критериями. Для независимого разбора нужен преподаватель или отдельный сервис обратной связи.

## Основания методики

- [Совет Европы о роли учащегося](https://www.coe.int/en/web/common-european-framework-reference-languages/the-user/learners-as-a-social-agent) и [передаче смысла](https://www.coe.int/en/web/common-european-framework-reference-languages/mediation). В заданиях нужно решить конкретную задачу и сохранить смысл для нового адресата.
- [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/pragmatics/) и [CARLA, University of Minnesota](https://clac.carla.umn.edu/speechacts/definition.html). Сравнение сказанного, подразумеваемого и ожидаемого действия.
- [Paul Nation, The Four Strands](https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/2007-Four-strands.pdf). Планирование практики понимания, высказывания, языковой формы и беглости.
- [Kim & Webb о распределённой практике](https://onlinelibrary.wiley.com/doi/abs/10.1111/lang.12479). Повторные попытки с перерывами.
- [Academic Phrasebank, University of Manchester](https://www.phrasebank.manchester.ac.uk/using-cautious-language/). Согласование силы вывода с доказательствами.
- Ориентиры вёрстки — [GOV.UK Design System](https://design-system.service.gov.uk/styles/layout/) и [W3C Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

## Хранение работ

Результаты и черновики остаются в localStorage текущего браузера. Из [тетради](https://ropiro.github.io/english-studies/#notes) можно скачать тексты или резервную копию JSON. При восстановлении текущие данные заменяются после подтверждения. Синхронизации с GitHub нет. Микрофон включается по запросу, запись доступна до перехода на другую страницу. Голоса Web Speech API и способ синтеза зависят от браузера и операционной системы. Внешние материалы открываются на сайтах авторов и издателей.

## Разработка

GitHub Pages публикует каталог `docs` из `main`. Сборка не требуется. Для локального запуска выполните `python3 -m http.server 8080 --directory docs` и откройте `http://localhost:8080`. Для записи голоса нужны защищённое соединение или localhost и разрешение пользователя.

Команда `node check.cjs` проверяет синтаксис, порядок подключения данных, структуру, количество тем, уникальность шагов и наличие шрифтов. Индексы модулей входят в ссылки и ключи прогресса. При их изменении понадобится перенос старого состояния.

- [Модули](docs/course.js) · [Шаги и контрольные ситуации](docs/paths.js) · [Смысловые различия](docs/meaning.js) · [Повторение](docs/recall.js)
- [Язык и смысл](docs/language.js) · [Основы B1](docs/lessons.js) · [Аудирование](docs/listening.js) · [Семинары](docs/seminars.js) · [Библиотека](docs/reading.js)
- [Интерфейс](docs/academy.js) · [Упражнения и хранение ответов](docs/study.js) · [Вёрстка](docs/edition.css)
- Локальные шрифты [Inter](docs/fonts/inter-OFL.txt) и [Source Serif 4](docs/fonts/source-serif-4-OFL.txt) распространяются по SIL Open Font License.

