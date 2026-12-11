import type { Lang } from '../data/i18n';
import { DIMENSIONS, type QuizResult, t } from '../data/quiz';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  lang: Lang
): string[] {
  const lines: string[] = [];
  if (lang === 'zh') {
    let current = '';
    for (const char of text) {
      const test = current + char;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = char;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  const words = text.split(/\s+/);
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Generates a 1080x1440 (3:4) editorial PNG result card purely on the client via Canvas 2D.
 */
export async function renderShareCardPng(
  result: QuizResult,
  lang: Lang
): Promise<string> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with available fonts
    }
  }

  const W = 1080;
  const H = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  const serifFont =
    lang === 'zh'
      ? '"Songti SC", "STSong", "Noto Serif CJK SC", "Newsreader", Georgia, serif'
      : '"Newsreader", Georgia, serif';
  const sansFont =
    lang === 'zh'
      ? '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Plus Jakarta Sans", sans-serif'
      : '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';

  // 1. Warm Linen paper background + ambient radial glow
  ctx.fillStyle = '#F7F5F0';
  ctx.fillRect(0, 0, W, H);

  const grad1 = ctx.createRadialGradient(180, 140, 20, 180, 140, 640);
  grad1.addColorStop(0, 'rgba(74, 107, 93, 0.085)');
  grad1.addColorStop(1, 'rgba(74, 107, 93, 0)');
  ctx.fillStyle = grad1;
  ctx.fillRect(0, 0, W, H);

  const grad2 = ctx.createRadialGradient(920, 1260, 20, 920, 1260, 620);
  grad2.addColorStop(0, 'rgba(184, 139, 106, 0.08)');
  grad2.addColorStop(1, 'rgba(184, 139, 106, 0)');
  ctx.fillStyle = grad2;
  ctx.fillRect(0, 0, W, H);

  // Subtle paper frame card
  drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 36);
  ctx.fillStyle = '#FCFBF8';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#E6E2D8';
  ctx.stroke();

  // 2. Top Colophon: Brand mark + label
  const padX = 112;
  const topY = 128;

  // Minimal ripple mark
  ctx.beginPath();
  ctx.arc(padX + 16, topY - 8, 16, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(74, 107, 93, 0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(padX + 16, topY - 8, 9.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(74, 107, 93, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(padX + 16, topY - 8, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#4A6B5D';
  ctx.fill();

  ctx.fillStyle = '#1E2421';
  ctx.font = `500 28px ${serifFont}`;
  ctx.textAlign = 'left';
  ctx.fillText('HumanCalm', padX + 46, topY);

  ctx.fillStyle = '#8A948F';
  ctx.font = `500 20px ${sansFont}`;
  ctx.textAlign = 'right';
  ctx.fillText(
    lang === 'zh' ? '60 秒心绪噪音雷达' : 'MENTAL NOISE RADAR',
    W - padX,
    topY - 2
  );

  // Hairline divider
  ctx.beginPath();
  ctx.moveTo(padX, topY + 34);
  ctx.lineTo(W - padX, topY + 34);
  ctx.strokeStyle = '#E6E2D8';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 3. Archetype Header + Noise Load Pill
  const noiseLabel = t(result.noiseLevel.label, lang);
  const badgeText =
    lang === 'zh'
      ? `噪音温度 · ${noiseLabel}`
      : `NOISE LOAD · ${noiseLabel.toUpperCase()}`;

  ctx.font = `600 21px ${sansFont}`;
  const pillW = ctx.measureText(badgeText).width + 44;
  const pillX = (W - pillW) / 2;
  const pillY = 204;

  drawRoundedRect(ctx, pillX, pillY, pillW, 44, 22);
  ctx.fillStyle = result.noiseLevel.tone === 'sage' ? '#EBF0ED' : '#F5ECE4';
  ctx.fill();

  ctx.fillStyle = result.noiseLevel.tone === 'sage' ? '#3B584C' : '#946B4C';
  ctx.textAlign = 'center';
  ctx.fillText(badgeText, W / 2, pillY + 29);

  // Archetype title
  const archetypeTitle = t(result.archetype.title, lang);
  ctx.fillStyle = '#1E2421';
  ctx.font = lang === 'zh' ? `600 60px ${serifFont}` : `500 62px ${serifFont}`;
  ctx.fillText(archetypeTitle, W / 2, 326);

  // Subtitle badge
  ctx.fillStyle = '#5C6661';
  ctx.font = `400 24px ${sansFont}`;
  ctx.fillText(t(result.archetype.badge, lang), W / 2, 372);

  // 4. Center 4-Axis Radar Chart
  const cx = W / 2;
  const cy = 626;
  const maxR = 175;
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]; // Top, Right, Bottom, Left

  // Concentric diamond rings (25%, 50%, 75%, 100%)
  [0.25, 0.5, 0.75, 1].forEach((ratio) => {
    ctx.beginPath();
    angles.forEach((a, idx) => {
      const px = cx + Math.cos(a) * maxR * ratio;
      const py = cy + Math.sin(a) * maxR * ratio;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.strokeStyle = ratio === 1 ? '#D8D3C8' : '#E9E5DC';
    ctx.lineWidth = ratio === 1 ? 2 : 1.5;
    ctx.stroke();
  });

  // Crosshair axes
  angles.forEach((a) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
    ctx.strokeStyle = '#E6E2D8';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  // Data polygon
  const dimKeys = DIMENSIONS.map((d) => d.key);
  const points = dimKeys.map((key, idx) => {
    const score = result.radarScores[key] / 100;
    const a = angles[idx];
    return {
      x: cx + Math.cos(a) * maxR * score,
      y: cy + Math.sin(a) * maxR * score,
      score: result.radarScores[key],
    };
  });

  ctx.beginPath();
  points.forEach((p, idx) => {
    if (idx === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(74, 107, 93, 0.22)';
  ctx.fill();
  ctx.strokeStyle = '#4A6B5D';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Polygon nodes
  points.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#FCFBF8';
    ctx.fill();
    ctx.strokeStyle = '#4A6B5D';
    ctx.lineWidth = 3.5;
    ctx.stroke();
  });

  // Axis labels + numeric values
  const labelOffsets = [
    { dx: 0, dy: -maxR - 34, align: 'center' as CanvasTextAlign },
    { dx: maxR + 28, dy: 6, align: 'left' as CanvasTextAlign },
    { dx: 0, dy: maxR + 42, align: 'center' as CanvasTextAlign },
    { dx: -maxR - 28, dy: 6, align: 'right' as CanvasTextAlign },
  ];

  DIMENSIONS.forEach((dim, idx) => {
    const off = labelOffsets[idx];
    const score = result.radarScores[dim.key];
    ctx.textAlign = off.align;

    ctx.fillStyle = '#1E2421';
    ctx.font = `600 22px ${sansFont}`;
    ctx.fillText(t(dim.shortLabel, lang), cx + off.dx, cy + off.dy - 10);

    ctx.fillStyle = '#5C6661';
    ctx.font = `500 20px ${sansFont}`;
    ctx.fillText(`${score}`, cx + off.dx, cy + off.dy + 18);
  });

  // 5. Grounding Quote Panel
  const quoteBoxY = 890;
  drawRoundedRect(ctx, padX, quoteBoxY, W - padX * 2, 186, 24);
  ctx.fillStyle = '#F7F5F0';
  ctx.fill();

  const quoteRaw = t(result.archetype.quote, lang);
  const quoteText = lang === 'zh' ? `“${quoteRaw}”` : `“${quoteRaw}”`;
  ctx.fillStyle = '#1E2421';
  ctx.font = lang === 'zh' ? `500 30px ${serifFont}` : `italic 400 32px ${serifFont}`;
  ctx.textAlign = 'center';

  const quoteLines = wrapText(ctx, quoteText, W - padX * 2 - 88, lang).slice(0, 3);
  const quoteLineH = 44;
  const quoteStartY =
    quoteBoxY + (186 - quoteLines.length * quoteLineH) / 2 + 32;
  quoteLines.forEach((line, i) => {
    ctx.fillText(line, W / 2, quoteStartY + i * quoteLineH);
  });

  // 6. One Today Micro-Action
  const actionY = 1134;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4A6B5D';
  ctx.font = `600 19px ${sansFont}`;
  ctx.fillText(
    lang === 'zh' ? '今日 10 分钟微行动' : 'ONE 10-MINUTE MICRO-ACTION TODAY',
    padX,
    actionY
  );

  ctx.fillStyle = '#333B37';
  ctx.font = `400 25px ${sansFont}`;
  const firstAction = t(result.archetype.actions[0], lang);
  const actionLines = wrapText(ctx, firstAction, W - padX * 2, lang).slice(0, 2);
  actionLines.forEach((line, i) => {
    ctx.fillText(line, padX, actionY + 42 + i * 36);
  });

  // 7. Bottom Footer Colophon
  ctx.beginPath();
  ctx.moveTo(padX, 1288);
  ctx.lineTo(W - padX, 1288);
  ctx.strokeStyle = '#E6E2D8';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#8A948F';
  ctx.font = `400 21px ${sansFont}`;
  ctx.textAlign = 'left';
  ctx.fillText(
    lang === 'zh'
      ? '喧嚣生活里的一间安静房间，找回人的节奏'
      : 'A quiet place to breathe, focus, and feel human again.',
    padX,
    1336
  );

  ctx.fillStyle = '#4A6B5D';
  ctx.font = `600 23px ${sansFont}`;
  ctx.textAlign = 'right';
  ctx.fillText('humancalm.com', W - padX, 1336);

  return canvas.toDataURL('image/png');
}
