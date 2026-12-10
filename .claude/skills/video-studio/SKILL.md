---
name: video-studio
description: Единый скилл для монтажа и создания видео. Роутит задачу к нужному инструменту: нарезка шортсов из длинного видео, рилс из говорящей головы, точечный монтаж через FFmpeg, моушн-графика и объясняющие ролики на Remotion/HyperFrames, 3D на Three.js, перенос движения (MotionClone). Использовать, когда просят смонтировать, нарезать, сделать рилс, шортс, ролик, анимацию, субтитры, превью, "сделай видео", /video-studio.
---

# video-studio

Один вход для всего видео. Сначала определи тип задачи по таблице, потом открой нужный скилл и работай по его SKILL.md. Не изобретай пайплайн заново.

## Роутер

| Что просят | Инструмент | Скилл / путь |
|---|---|---|
| Нарезать длинное видео (подкаст, вебинар, стрим) на вирусные вертикальные клипы с анимированными субтитрами | claude-shorts | `shorts` (`/shorts файл.mp4`) |
| Сырой дубль говорящей головы (оговорки, паузы) в готовый рилс 1080x1920: лучшие дубли, субтитры, SFX, B-roll | ghost-editor | `ghost-editor` (19 стилей: Clean OS, Seoul list, RESULT, stan style...) |
| Точечная операция с файлом: обрезка, склейка, ресайз, скорость, громкость LUFS, шумодав, HDR>SDR, паддинг, экспорт под платформу, проверка результата | ffmpeg-skill (42 локальных инструмента) | `ffmpeg-skill` |
| Объясняющий ролик, инфографика, графики, нижние трети, титры, кинетическая типографика, B-roll к говорящей голове, промо репозитория | motion-skills | `motion-explainer-video`, `motion-animated-infographic`, `motion-chart-animation`, `motion-lower-thirds`, `motion-talking-head-b-roll`, `motion-repo-launch-video`, `motion-remotion-video`, `motion-javascript-animation`, `motion-animation-principles`, `motion-motion-art-direction` |
| 3D-сцена, WebGL/WebGPU, шейдеры, постобработка | threejs-skills | `threejs-fundamentals`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-shaders`, `threejs-postprocessing`, `threejs-animation`, `threejs-react-three-fiber` и др. |
| Перенести движение камеры из референса на новый ИИ-клип | MotionClone | `~/video-tools/MotionClone` (нужна GPU, на обычном ноуте не пойдёт) |
| Собрать видео целиком из HTML и отрендерить в MP4, отредактировать готовое, переделать чужой ролик | HyperFrames (heygen-com/hyperframes) | `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `reverse-any-video`, `remotion-to-hyperframes`, `slideshow`, `media-use`, `style-sampling`, `figma` |
| Найти ещё инструмент под нестандартную задачу | каталог | `~/video-tools/awesome-claude-video-skills/README.md` (652 репо, с оценкой безопасности) |

Уже были раньше, подключай по задаче: `karapro-remotion` (бренд KaraPro), `remotion-best-practices`, `video-use`, `radar` (разбор чужих роликов).

## Сборка ролика целиком (типовой порядок)

1. **Вход.** Есть исходник? `ffmpeg-skill`: probe, понять длину, fps, звук. Нет исходника: сценарий (`reels-scenarist`), потом графика через motion-skills.
2. **Структура.** Длинное > `shorts`. Говорящая голова > `ghost-editor`. Без съёмки > motion-skills.
3. **Графика и анимация.** Remotion или HyperFrames. Бренд KaraPro: `karapro-remotion`.
4. **Звук.** Чистка и громкость: `ffmpeg-skill` (loudness, denoise). Целевая громкость соцсетей: около -14 LUFS.
5. **Экспорт и проверка.** `ffmpeg-skill` export под платформу + verify. Всегда проверить результат глазами: кадры с таймкодами, а не "должно быть нормально".

## Правила

- Один ролик, один инструмент ведущий. Остальные только для узких шагов.
- Сначала `--dry-run` там, где он есть, потом боевой запуск.
- Исходники не перезаписывать. Результат в отдельную папку `out/`.
- Платные API не дёргать без явного "да". Локальный FFmpeg, Whisper и Remotion бесплатны.
- ghost-editor может слать кадры B-roll в Gemini (нужен свой ключ). Без ключа не включать эту проверку и сказать об этом.
- Тяжёлые зависимости (torch, whisper, mediapipe для `shorts`) ставятся через `scripts/setup-video-skills.sh --deps`, по умолчанию не ставятся.
- Если инструмента нет в `~/.claude/skills`, запусти `bash scripts/setup-video-skills.sh`.

## Быстрые старты

```bash
# нарезка шортсов
/shorts ~/Videos/talk.mp4
# рилс из говорящей головы: отдай файл и скажи "сделай рилс в стиле Clean OS"
# точечный монтаж
python3 ~/.claude/skills/ffmpeg-skill/scripts/probe.py video.mp4 --json-brief
python3 ~/.claude/skills/ffmpeg-skill/scripts/silence.py video.mp4 --help
```
