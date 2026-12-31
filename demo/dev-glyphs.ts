import {
  DESIGNED_CJK_GLYPHS,
  NEV_CJK_GLYPHS,
  NEV_GLYPHS,
  STD_CJK_GLYPHS,
  STD_GLYPHS,
  type VectorGlyph
} from '../src/glyphs';

const GLYPH_ALPHANUM = Array.from('0123456789ABCDEFGHJKLMNPQRSTUVWXYZ');
const GLYPH_PROVINCES = Array.from('京津冀晋蒙辽吉黑沪苏浙皖闽赣鲁豫鄂湘粤桂琼渝川贵云藏陕甘青宁新');
const GLYPH_SPECIAL = Array.from('挂使领港澳学警试超临应急');
const CJK_CHECK = /[\u4e00-\u9fff]/;

const createVectorSlot = (ch: string, entry: VectorGlyph, label: string, isMuted = false): HTMLElement => {
  const slot = document.createElement('div');
  slot.className = isMuted ? 'glyph-slot glyph-slot--alt' : 'glyph-slot';
  const box = document.createElement('div');
  box.className = 'glyph-card-box';
  box.innerHTML =
    `<svg viewBox="-1 -1 ${entry.w + 2} ${entry.h + 2}" preserveAspectRatio="xMidYMid meet" aria-label="${ch} ${label}">` +
    `<rect x="0" y="0" width="${entry.w}" height="${entry.h}" fill="none" stroke="rgba(100,116,139,0.45)" stroke-width="0.6" stroke-dasharray="2 2"/>` +
    `<path d="${entry.d}" fill="${isMuted ? '#334155' : '#141414'}" fill-rule="evenodd"/>` +
    `</svg>`;
  const tag = document.createElement('span');
  tag.className = 'glyph-slot-tag';
  tag.textContent = label;
  slot.appendChild(box);
  slot.appendChild(tag);
  return slot;
};

const createPlaceholderSlot = (ch: string, w: number, h: number, placeholderText: string, label: string): HTMLElement => {
  const slot = document.createElement('div');
  slot.className = 'glyph-slot glyph-slot--placeholder';
  const box = document.createElement('div');
  box.className = 'glyph-card-box';
  box.innerHTML =
    `<svg viewBox="-1 -1 ${w + 2} ${h + 2}" preserveAspectRatio="xMidYMid meet" aria-label="${ch} ${label}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="rgba(148,163,184,0.08)" stroke="rgba(148,163,184,0.6)" stroke-width="0.8" stroke-dasharray="3 2.5"/>` +
    `<text x="${w / 2}" y="${h / 2}" text-anchor="middle" dominant-baseline="central" font-size="${placeholderText.length > 1 ? 10 : 14}" fill="#94a3b8">${placeholderText}</text>` +
    `</svg>`;
  const tag = document.createElement('span');
  tag.className = 'glyph-slot-tag';
  tag.textContent = label;
  slot.appendChild(box);
  slot.appendChild(tag);
  return slot;
};

const renderPlateGlyphSection = (
  title: string,
  alphanumTable: Record<string, VectorGlyph>,
  cjkTable: Record<string, VectorGlyph>,
  targetChars: string[],
  variant: 'nev' | 'std',
  boxW: number,
  boxH: number
): HTMLElement => {
  const section = document.createElement('div');
  section.className = 'glyph-group';

  let extractedCount = 0;
  let extractedBytes = 0;
  let fallbackBytes = 0;

  const grid = document.createElement('div');
  grid.className = 'glyph-grid';

  for (const ch of targetChars) {
    const isCjk = CJK_CHECK.test(ch);
    const extracted = isCjk ? cjkTable[ch] : alphanumTable[ch];
    const fallback = isCjk ? DESIGNED_CJK_GLYPHS[ch] : undefined;

    if (extracted) {
      extractedCount += 1;
      extractedBytes += extracted.d.length;
    }
    if (fallback) {
      fallbackBytes += fallback.d.length;
    }

    const card = document.createElement('div');
    card.className = `glyph-card glyph-card--${variant}` + (extracted ? '' : ' glyph-card--missing');
    const tipParts = [`${ch}`];
    tipParts.push(extracted ? `提取 ${extracted.w}×${extracted.h} (${extracted.d.length} B)` : '提取：待补拍/待提取');
    if (isCjk) {
      tipParts.push(fallback ? `fallback ${fallback.w}×${fallback.h} (${fallback.d.length} B)` : 'fallback：无');
    }
    card.title = tipParts.join(' · ');

    const pair = document.createElement('div');
    pair.className = 'glyph-pair';
    pair.appendChild(
      extracted
        ? createVectorSlot(ch, extracted, '提取')
        : createPlaceholderSlot(ch, boxW, boxH, '待提取', '提取')
    );
    if (isCjk) {
      pair.appendChild(
        fallback
          ? createVectorSlot(ch, fallback, 'fallback', true)
          : createPlaceholderSlot(ch, boxW, boxH, '—', 'fallback')
      );
    }

    const meta = document.createElement('div');
    meta.className = 'glyph-card-meta';
    if (extracted) {
      meta.textContent = `${ch} · ${extracted.d.length}B`;
    } else if (fallback) {
      meta.textContent = `${ch} · 兜底 ${fallback.d.length}B`;
    } else {
      meta.textContent = `${ch} · 缺失`;
    }

    card.appendChild(pair);
    card.appendChild(meta);
    grid.appendChild(card);
  }

  const head = document.createElement('div');
  head.className = 'glyph-group-head';
  const h3 = document.createElement('h3');
  h3.textContent = title;
  const stats = document.createElement('span');
  stats.className = 'glyph-group-stats';
  stats.textContent = `已提取 ${extractedCount} / ${targetChars.length}（${(extractedBytes / 1024).toFixed(1)} KB）· fallback 中文 ${(fallbackBytes / 1024).toFixed(1)} KB`;
  head.appendChild(h3);
  head.appendChild(stats);

  section.appendChild(head);
  section.appendChild(grid);
  return section;
};

export const mountDevGlyphs = (): void => {
  const glyphsRoot = document.getElementById('glyphs-root');
  if (!glyphsRoot) {
    return;
  }
  glyphsRoot.appendChild(
    renderPlateGlyphSection(
      '新能源汽车号牌字形（NEV_GLYPHS + NEV_CJK_GLYPHS）',
      NEV_GLYPHS,
      NEV_CJK_GLYPHS,
      [...GLYPH_ALPHANUM, ...GLYPH_PROVINCES],
      'nev',
      43,
      90
    )
  );
  glyphsRoot.appendChild(
    renderPlateGlyphSection(
      '普通金属号牌字形（STD_GLYPHS + STD_CJK_GLYPHS）',
      STD_GLYPHS,
      STD_CJK_GLYPHS,
      [...GLYPH_ALPHANUM, ...GLYPH_PROVINCES, ...GLYPH_SPECIAL],
      'std',
      45,
      90
    )
  );
};
