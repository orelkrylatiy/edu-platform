# EDU Platform — учебные материалы

Ветка `content` — канонический источник образовательных материалов. Код приложения находится в `main`. Репозиторий публичный: не добавляй сюда личные заметки, прогресс, контакты, приватные Wiki-экспорты или секреты.

## Работа в отдельном worktree

```bash
git fetch origin
git worktree add ../edu-materials content
# Если локальной ветки ещё нет:
# git worktree add -b content ../edu-materials origin/content
```

## Структура

- `content/courses/<slug>.json` — публикуемые курсы.
- `content/system-analyst/source/*.md` — исходники специального SA-адаптера.
- `content/drafts/` — непубликуемые черновики (English Speaking пока здесь).

## Добавление курса

1. Создай JSON по примеру `content/courses/frontend.json` и [контракту v1](https://github.com/orelkrylatiy/edu-platform/blob/main/docs/content.md).
2. Курс: id, title, description, skills, lessons. Урок: id, title, module, minutes, body (Markdown), tasks. Задание: id, text (Markdown), type (theory, practice, assessment, gate), optional (boolean). Для практики — массив practice; для справочных документов — documents; для критериев — rubric с max=2. Каждому уроку/практике нужно хотя бы одно задание.
3. ID уникальны во всех курсах и неизменны после публикации. Не меняй порядок старых чекбоксов SA без миграции. Не сохраняй персональные отметки в исходниках.
4. Черновики держи в drafts; переноси в courses только после проверки. Универсального импорта произвольного Markdown пока нет. Только SA использует явный source_adapter: system-analyst-v1; default_enrollment — необязательный признак стартового курса владельца.
5. Изменения ветки content сами по себе не публикуются. Приложение использует явно выбранную ревизию материалов; следуй инструкции в main/docs/content.md. Перед релизом проверь diff, схему, тесты и публичность содержимого.
