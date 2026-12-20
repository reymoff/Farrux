# Farrux: видео-кит для Claude Code

Открой репо в Claude Code, и хук `SessionStart` сам поставит всё ниже (`scripts/setup-video-kit.sh`, повторный запуск ~5 сек).

| # | Что | Зачем | Тип |
|---|-----|-------|-----|
| 1 | [HyperFrames](https://github.com/heygen-com/hyperframes) | HTML в MP4: титры, сцены | плагин |
| 2 | [Remotion skills](https://github.com/remotion-dev/skills) | видео на React, субтитры, рендер | скиллы `remotion-*` |
| 3 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | анти-шаблонный дизайн | скиллы `design-taste-*` и др. |
| 4 | [impeccable](https://github.com/pbakaus/impeccable) | `/impeccable audit`, `polish` и ещё 22 | плагин |
| 5 | [Emil Kowalski skills](https://github.com/emilkowalski/skills) | анимации: кривые, тайминги | скиллы `animate`, `emil-design-eng` |
| 6 | [video-use](https://github.com/browser-use/video-use) | режет сырое видео по расшифровке | скилл, нужен `ELEVENLABS_API_KEY` в `~/video-use/.env` |
| 7 | [frontend-design](https://github.com/anthropics/claude-plugins-official) | выразительные кадры и страницы | плагин |
| 8 | [Replica](https://github.com/Jakeschincariol/replica-skill) | клон приложения за 11 этапов, clean room | скиллы `replica-*` в `.claude/skills`, MIT |
| 9 | scout | ищет и ставит готовые скиллы, плагины, коннекторы | скилл `.claude/skills/scout` |
| 10 | turoperator-uz | турэксперт для граждан Узбекистана: безвиз и виза по прилёту, билеты, отели, экскурсии, расчёт, КП | скилл `.claude/skills/turoperator-uz` |
| 11 | [travel-search-ru](https://github.com/MissiaL/travel-search-ru) | живой поиск туров, отелей, рейсов, экскурсий (сервис mcp.botclaw.ru) | скилл, MIT |

Скиллы из `.claude/skills` скрипт линкует в `~/.claude/skills`, поэтому они работают в любой папке на компьютере. В чате Claude (телефон, веб) те же `replica` и `tool-scout` сохранены в аккаунте.

## Синхронизация скиллов между устройствами

Скилл, созданный в Claude Code на одном компьютере, сам появляется на другом. Источник правды: приватный репозиторий `reymoff/claude-skills`.

```bash
python3 scripts/install-skills-sync.py   # один раз на каждом компьютере (Windows: python)
```

Установщик ставит хуки на начало и конец сессии. `skills-sync.py` тянет репо, отправляет новые и изменённые скиллы из `~/.claude/skills`, забирает чужие. Удаления не разносит, скиллы с ключами и `.env` не отправляет, лог в `~/.claude/skills-sync.log`.

В чат и на телефон скилл попадает через аккаунт claude.ai: скажи в чате "синхронизируй скиллы" (скилл `skill-sync`) и сохрани карточки. Обратно, из аккаунта в Claude Code, скиллы приезжают сами: это встроенная синхронизация Claude Code.

## Радар конкурентов

Скилл `radar` (`.claude/skills/radar`): Claude смотрит ролик кадрами с таймкодами и слушает через субтитры или локальный Whisper, парсит ленту канала, считает выбросы, собирает дашборд. Бесплатно, без ключей. Работает из облачной сессии в окружении `radar-online`, компьютер не нужен. Ленту Instagram берёт через официальный Graph API.

```bash
python .claude/skills/radar/scripts/radar.py watch https://www.instagram.com/reel/XXXX/
python .claude/skills/radar/scripts/radar.py scan https://www.youtube.com/@канал --limit 30
python .claude/skills/radar/scripts/radar.py dash   # radar/dashboard.html
```

В чате проще: "посмотри этот рилс" или "разбери канал конкурента", скилл подхватится сам.

## Поиск готовых решений

Скилл `scout` (`.claude/skills/scout`): под любую задачу ищет готовые скиллы, плагины и коннекторы (подключённые, каталоги Claude, skills.sh, GitHub), ставит бесплатный и сразу применяет.

## Шаблон рилса KaraPro

`reels-karapro/`: готовый ролик на Remotion в стиле KaraPro, тексты меняются без кода. Подробности в его README.

## Рамка зон Instagram

`assets/ramka-instagram-1080x1920.png`: прозрачный PNG 1080×1920. Кладёшь верхним слоем, смотришь, что закроет интерфейс Reels.
Верх 200 px, низ 320 px, иконки справа 130 px, ник и описание от 1190 px.

## Шрифты

- [fontshare.com](https://www.fontshare.com) бесплатные, лицензию смотри у каждого
- [fontesk.com](https://fontesk.com) подборки
- [fontjoy.com](https://fontjoy.com) пары шрифтов

Remotion бесплатен для частных лиц и компаний до 3 человек, дальше платно (их LICENSE.md).
