# 正念轻语引导配音清单与音频规范（Voice Guidance Manifest）

> 代码层已完成全部接入：将对应 `.mp3` 文件放入 `public/audio/voice/zh/` 与 `public/audio/voice/en/` 后，`/reset` 练习室的「**轻语 / Voice**」模式会自动激活（无需修改任何代码），并配合背景白噪音自动 `-4 dB` 平滑闪避（Ducking）。在音频文件放入前，选择「轻语」会静默平滑降级为颂钵引导。

## 1. 目录与文件命名规范

```text
public/audio/voice/
├── zh/
│   ├── space-1-1.mp3  ...  space-3-3.mp3   (9 句 · 3 分钟呼吸空间)
│   └── scan-head.mp3  ...  scan-legs.mp3   (6 句 · 正念身体扫描)
└── en/
    ├── space-1-1.mp3  ...  space-3-3.mp3   (9 clips · 3-Min Breathing Space)
    └── scan-head.mp3  ...  scan-legs.mp3   (6 clips · Mindful Body Scan)
```

单语言共 **15 句**（中英合计 **30 段**），建议总大小控制在 `1.2–1.6 MB` 以内（按需懒加载，首页零开销）。

## 2. 声音质感与后期规格

- **声线风格**：低语速（比正常播报慢 15%–20%）、偏暖、略带气声，句间自然停顿，避免新闻播音腔与夸张起伏。
- **推荐编码**：单声道（Mono）、`44.1 kHz`、`64 kbps` MP3（每句 5–8 秒 ≈ `40–60 KB`）。
- **统一后期命令（已安装 `ffmpeg` 时可直接批处理）**：
  - `-16 LUFS` 响度对齐（与网站合成白噪音和颂钵自然融合）
  - `lowpass=f=9500` 柔和切掉刺耳齿音高频
  - 句首 `50ms` 淡入 + 句尾 `80ms` 淡出

```bash
# 示例：将 raw/ 目录下的原始音频批处理为温润轻语 MP3
mkdir -p public/audio/voice/zh
for f in raw/zh/*.wav raw/zh/*.mp3; do
  [ -e "$f" ] || continue
  base=$(basename "${f%.*}")
  ffmpeg -y -i "$f" \
    -ac 1 -ar 44100 \
    -af "highpass=f=85,lowpass=f=9500,loudnorm=I=-16:TP=-2:LRA=9,afade=t=in:d=0.05" \
    -b:a 64k "public/audio/voice/zh/${base}.mp3"
done
```

## 3. 3 分钟呼吸空间（3-Minute Breathing Space · 9 句）

> 节奏说明：每阶段 60 秒，每 20 秒触发 1 句。每阶段第 1 句会在柔和颂钵敲响 `1.35s` 后入声，第 2、3 句直接轻声衔接，留足 10–14 秒空白给呼吸。

| 文件名 | 触发时间 | 中文文案（`zh/`） | 英文文案（`en/`） | 建议时长 |
|---|---|---|---|---|
| `space-1-1.mp3` | `00:01` | 先停下来，轻轻问自己：此刻脑海里正飘过哪些念头？ | Pause and ask gently: what thoughts are passing through my mind right now? | 6–7s |
| `space-1-2.mp3` | `00:20` | 留意当下的情绪——疲惫、烦躁、平静或不确定，只需轻轻看见它。 | Notice any emotions present — ease, tension, or restlessness — simply name them. | 7–8s |
| `space-1-3.mp3` | `00:40` | 感受此刻身体的每一处信号，不评判、不急着改变，也不必逃避。 | Sense your body just as it is right now, without trying to fix or push anything away. | 7–8s |
| `space-2-1.mp3` | `01:01` | 把纷乱漂浮的注意力轻轻收拢，安放在一呼一吸的起伏上。 | Gently gather your scattered attention and bring it to one anchor: your breath. | 6–7s |
| `space-2-2.mp3` | `01:20` | 感受空气轻柔进出、胸腹自然起伏，让呼吸成为稳住心神的锚。 | Follow each cool inhale and each soft exhale, steady like an anchor resting below the waves. | 7–8s |
| `space-2-3.mp3` | `01:40` | 如果思绪又飘走了，不用责怪自己，温柔地把它带回下一次呼气。 | If your mind wanders, smile inwardly and kindly return to this next breath. | 6–7s |
| `space-3-1.mp3` | `02:01` | 从这份安稳的中心出发，把觉察慢慢向外打开，柔和包裹住整个身体。 | From this steady center, slowly widen your awareness to hold your entire body. | 7–8s |
| `space-3-2.mp3` | `02:20` | 感受放松的肩膀、安稳的坐姿，以及皮肤与周围空气轻轻接触的感觉。 | Feel your shoulders soften, your posture settle, and the quiet space around you. | 7–8s |
| `space-3-3.mp3` | `02:40` | 念头并没有消失，情绪也没有被压制——只是我们不再被它自动裹挟。 | Thoughts have not vanished — you are simply stepping back, no longer swept away. | 7–8s |

## 4. 正念身体扫描（Mindful Body Scan · 6 句）

> 节奏说明：3 分钟模式每部位 30 秒，5 分钟模式每部位 50 秒。每次部位切换先轻敲颂钵，余韵散开 `1.35s` 后播报 6–8 秒轻语，其余时间完全留白。

| 文件名 | 部位 | 中文文案（`zh/`） | 英文文案（`en/`） | 建议时长 |
|---|---|---|---|---|
| `scan-head.mp3` | 额头与眼周 | 轻轻舒展微皱的眉心。让看了一天屏幕的眼周肌肉慢慢松开、柔和沉下来。 | Soften the space between your eyebrows. Let the tiny muscles around your eyes unclench and rest. | 7–8s |
| `scan-jaw.mp3` | 牙关与颈部 | 微微松开上下牙关，让舌尖轻放下来，顺着呼气把颈部两侧的紧绷交出去。 | Part your back teeth slightly. Let your tongue drop from the roof of your mouth and soften your neck. | 7–8s |
| `scan-shoulders.mp3` | 双肩与手臂 | 留意双肩是不是悄悄耸着。下一次呼气时，让肩膀顺着重力自然下沉，手臂变得温暖沉实。 | Notice if your shoulders are creeping up. On your next exhale, let them melt down an inch with gravity. | 8–9s |
| `scan-chest.mp3` | 胸口与后背 | 感受胸廓随着呼吸柔和起伏，让绷了一天的后背放心交给靠背或椅面承托。 | Sense the gentle rise and fall of your ribs. Let your back feel steadily supported behind you. | 7–8s |
| `scan-belly.mp3` | 腹部与双手 | 松开习惯性微紧的腹部。摊开手指，感受掌心此刻安静、松弛的温度。 | Release any hidden tightness in your stomach. Uncurl your fingers and feel quiet warmth in your palms. | 7–8s |
| `scan-legs.mp3` | 双腿与脚底 | 感受双腿沉稳的重量，以及脚底踏实踩在地面上的承托感。此刻你很安全，不必赶路。 | Feel the solid weight of your legs and the ground steadily holding your feet. You are safe and unhurried. | 8–9s |
