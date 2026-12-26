# English Studies

[Английский язык](https://ropiro.github.io/english-studies/) · [Специальные дисциплины](https://ropiro.github.io/english-studies/special.html)

На первой странице опубликовано оглавление основного курса. В нём 14 разделов, 66 глав и 173 подраздела. На второй странице указаны только название и статус подготовки.

## Сборка

GitHub Pages публикует каталог `docs/` ветки `main`. Названия и порядок тем задаются в [outline/program.json](outline/program.json). Сборка читает только оглавление. Для запуска нужен Node.js, дополнительных пакетов нет.

- `node outline/build.mjs` обновляет обе HTML-страницы.
- `node outline/build.mjs --check` сверяет их с оглавлением и проверяет состав каталога публикации.
- `node check.cjs` также проверяет материалы предыдущих изданий.

Для просмотра можно открыть `docs/index.html` в браузере.

## Исходники

[Рукописи обеих частей](https://github.com/ropiro/english-studies/tree/two-volumes-source/edition) хранятся отдельно в ветке `two-volumes-source`. Предыдущая версия сайта сохранена в [authors/reader-v6/](authors/reader-v6/), более ранние материалы — в [authors/previous/](authors/previous/). Эти каталоги не входят в публикацию GitHub Pages.
