import {
  buildGeometry,
  CHARIOT_PATHS,
  EMBLEM_RECTS,
  normalizePlateNo,
  VALID_DATE_RE,
  type ChinaLicensePlateGlyphMode,
  type ChinaLicensePlateOptions,
  type PlateGlyph,
  type PlateLayout,
  type PlateSpec
} from './core';
import { getVectorGlyph } from './glyphs';

const GLYPH_FONT_FAMILY =
  "'DIN Alternate', 'Barlow Condensed', 'Arial Narrow', 'Roboto Condensed', 'PingFang SC', 'Heiti SC', 'Microsoft YaHei', sans-serif";

const CJK_ASC = 82;
const CJK_DESC = 10.5;
const LATIN_CAP_HEIGHT = 71.2;
const TEMP_VALID_LABEL_CHARS = ['有', '效', '期', '至'];

let idCounter = 0;

const nextIdPrefix = (prefix?: string): string => {
  if (typeof prefix === 'string' && prefix.trim().length > 0) {
    return prefix.trim();
  }
  idCounter += 1;
  return `clp-${idCounter}`;
};

const escapeAttr = (value: string): string => {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
};

const escapeText = (value: string): string => {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
};

const getGlyphTransform = (g: PlateGlyph): string => {
  const cx = g.x + g.width / 2;
  if (g.isCjk) {
    const totalH = CJK_ASC + CJK_DESC;
    const baselineY = g.y + g.height * (CJK_ASC / totalH);
    return `translate(${cx}, ${baselineY.toFixed(2)}) scale(${(g.width / 92).toFixed(4)}, ${(g.height / totalH).toFixed(4)})`;
  }
  const nw = g.char === 'W' || g.char === 'M' ? 70 : 53;
  const baselineY = g.y + g.height;
  return `translate(${cx}, ${baselineY.toFixed(2)}) scale(${(g.width / nw).toFixed(4)}, ${(g.height / LATIN_CAP_HEIGHT).toFixed(4)})`;
};

const parseValidUntil = (value: string): { year: string; month: string; day: string } | null => {
  const m = value.match(VALID_DATE_RE);
  if (!m) {
    return null;
  }
  return { year: m[1], month: m[2], day: m[3] };
};

const getPaperTempRegionFontSize = (regionText: string): number => {
  const len = regionText.trim().length;
  if (len >= 9) {
    return 7.8;
  }
  if (len >= 7) {
    return 8.8;
  }
  return 10.2;
};

const getEntryRegionFontSize = (regionText: string, isMoto: boolean): number => {
  const len = regionText.trim().length;
  if (isMoto) {
    return len >= 6 ? 3.4 : 4.1;
  }
  if (len >= 8) {
    return 7.6;
  }
  if (len >= 6) {
    return 8.4;
  }
  return 9.2;
};

const getEntryCrossFontSize = (text: string, isMoto: boolean): number => {
  const len = text.trim().length;
  if (isMoto) {
    return len >= 4 ? 3.2 : 3.9;
  }
  if (len >= 5) {
    return 7.2;
  }
  if (len >= 4) {
    return 8.1;
  }
  return 9.2;
};

const buildFrameRectAttrs = (spec: PlateSpec): string => {
  const inset = spec.theme.borderInset;
  const w = spec.width - inset * 2;
  const h = spec.height - inset * 2;
  return `x="${inset}" y="${inset}" width="${w}" height="${h}" rx="${spec.theme.innerCornerRadius}"`;
};

const buildInnerHighlightRectAttrs = (spec: PlateSpec): string => {
  const offset = spec.theme.borderInset + spec.theme.borderWidth * 0.65;
  const w = spec.width - offset * 2;
  const h = spec.height - offset * 2;
  const rx = Math.max(1, spec.theme.innerCornerRadius - spec.theme.borderWidth * 0.5);
  return `x="${offset}" y="${offset}" width="${w}" height="${h}" rx="${rx}"`;
};

const renderGlyphs = (
  glyphs: PlateGlyph[],
  defaultColor: string,
  fontWeight: number,
  layout: PlateLayout,
  glyphMode: ChinaLicensePlateGlyphMode = 'vector'
): string => {
  const fontStyle = `font-family:${GLYPH_FONT_FAMILY};`;
  return glyphs
    .map((g) => {
      const fill = g.color || defaultColor;
      const vector = glyphMode === 'vector' ? getVectorGlyph(g.char, layout) : undefined;
      if (vector) {
        const sx = (g.width / vector.w).toFixed(4);
        const sy = (g.height / vector.h).toFixed(4);
        return `<g transform="translate(${g.x.toFixed(2)}, ${g.y.toFixed(2)}) scale(${sx}, ${sy})"><path d="${vector.d}" fill="${fill}" fill-rule="evenodd"/></g>`;
      }
      return `<g transform="${getGlyphTransform(g)}"><text style="${fontStyle}" text-anchor="middle" dominant-baseline="alphabetic" font-size="100" font-weight="${fontWeight}" fill="${fill}">${escapeText(g.char)}</text></g>`;
    })
    .join('');
};

const buildContainerStyle = (spec: PlateSpec, size?: number): string => {
  const hasFixedSize = typeof size === 'number' && Number.isFinite(size) && size > 0;
  const baseParts = [
    'position:relative',
    'display:inline-flex',
    'align-items:center',
    'justify-content:center',
    'box-sizing:border-box',
    'vertical-align:middle',
    'user-select:none',
    spec.theme.dashed ? 'filter:none' : 'filter:drop-shadow(0 1px 2px rgba(0, 0, 0, 0.14))'
  ];
  if (hasFixedSize) {
    const height = Math.ceil((size * spec.height) / spec.width);
    baseParts.push(`width:${size}px`, `height:${height}px`, 'max-width:100%', 'max-height:100%');
  } else {
    baseParts.push('width:100%', 'height:100%', `aspect-ratio:${spec.width} / ${spec.height}`);
  }
  return baseParts.join(';');
};

/**
 * 仅生成内联样式的车牌 `<svg>...</svg>` 字符串。
 */
export const renderLicensePlateSvg = (options: ChinaLicensePlateOptions): string => {
  const side = options.side ?? 'front';
  const glyphMode: ChinaLicensePlateGlyphMode = options.glyphMode ?? 'vector';
  const validUntil = typeof options.validUntil === 'string' ? options.validUntil : '';
  const regionText = typeof options.regionText === 'string' ? options.regionText : '';
  const fromText = typeof options.fromText === 'string' ? options.fromText.trim() : '';
  const viaText = typeof options.viaText === 'string' ? options.viaText.trim() : '';
  const toText = typeof options.toText === 'string' ? options.toText.trim() : '';
  const hasValidUntil = validUntil.trim().length > 0;
  const hasRegionText = regionText.trim().length > 0;
  const validUntilParts = hasValidUntil ? parseValidUntil(validUntil) : null;

  const geometry = buildGeometry(options.plateNo, options.type, options.color, side);
  const { spec } = geometry;
  const { theme } = spec;
  const displayTitle = normalizePlateNo(options.plateNo) || (typeof options.plateNo === 'string' ? options.plateNo : '');

  const uid = nextIdPrefix(options.idPrefix);
  const clipId = `lp-c-${uid}`;
  const gradId = `lp-g-${uid}`;
  const emblemClipId = `lp-e-${uid}`;
  const paperLatticeId = `lp-l-${uid}`;
  const paperRibbonStripeId = `lp-r-${uid}`;

  const hasPaperLattice = Boolean(spec.isPaper && spec.layout !== 'tractor');
  const paperPatternColor = theme.patternColor || '#35b4e2';
  const paperRibbonColor = theme.ribbonColor || '#76cbe2';

  const defsParts: string[] = [
    `<clipPath id="${escapeAttr(clipId)}"><rect width="${spec.width}" height="${spec.height}" rx="${theme.cornerRadius}" ry="${theme.cornerRadius}"/></clipPath>`
  ];
  if (theme.gradientStops) {
    const stops = theme.gradientStops
      .map(([offset, stopColor]) => {
        return `<stop offset="${offset}" stop-color="${stopColor}"/>`;
      })
      .join('');
    defsParts.push(
      `<linearGradient id="${escapeAttr(gradId)}" x1="0%" y1="0%" x2="0%" y2="100%">${stops}</linearGradient>`
    );
  }
  if (geometry.emblemCenter) {
    defsParts.push(`<clipPath id="${escapeAttr(emblemClipId)}"><circle r="16.5"/></clipPath>`);
  }
  if (hasPaperLattice) {
    defsParts.push(
      `<pattern id="${escapeAttr(paperLatticeId)}" width="5.2" height="5.2" patternUnits="userSpaceOnUse">` +
        `<path d="M2.6 0 L3.2 2.0 L5.2 2.6 L3.2 3.2 L2.6 5.2 L2.0 3.2 L0 2.6 L2.0 2.0 Z" fill="${paperPatternColor}" fill-opacity="0.48"/>` +
        `<path d="M0 0 L5.2 5.2 M5.2 0 L0 5.2" fill="none" stroke="${paperPatternColor}" stroke-width="0.32" stroke-opacity="0.52"/>` +
        `<circle cx="2.6" cy="2.6" r="0.55" fill="#ffffff"/>` +
        `</pattern>`
    );
  }
  if (spec.isEntry) {
    defsParts.push(
      `<pattern id="${escapeAttr(paperRibbonStripeId)}" width="4" height="1.6" patternUnits="userSpaceOnUse">` +
        `<rect width="4" height="1.6" fill="${paperRibbonColor}"/>` +
        `<rect width="4" height="0.55" fill="#ffffff" fill-opacity="0.28"/>` +
        `</pattern>`
    );
  }

  let bodySvg = '';

  if (spec.layout === 'paperTemp') {
    const chariotSvg = CHARIOT_PATHS.map((d) => {
      return `<path d="${d}"/>`;
    }).join('');
    const regionSvg = spec.showRegion
      ? `<text x="20" y="87.5" font-size="10.2" font-weight="700" fill="#181818">限定在</text>` +
        (hasRegionText
          ? `<text x="99" y="87.5" text-anchor="middle" font-size="${getPaperTempRegionFontSize(regionText)}" font-weight="700" fill="#181818">${escapeText(regionText)}</text>`
          : '') +
        `<text x="200" y="87.5" text-anchor="end" font-size="10.2" font-weight="700" fill="#181818">区域内行驶</text>`
      : '';
    const validLabelSvg = TEMP_VALID_LABEL_CHARS.map((ch, i) => {
      return `<text x="16.5" y="${99 + i * 10}" font-size="9.5" font-weight="700" fill="#181818" text-anchor="middle">${ch}</text>`;
    }).join('');
    let dateSvg = '';
    if (hasValidUntil && !validUntilParts) {
      dateSvg = `<text x="124" y="123" text-anchor="middle" font-size="17" font-weight="800" fill="#181818" letter-spacing="1.5">${escapeText(validUntil)}</text>`;
    } else {
      const items = [
        ...(validUntilParts ? [{ x: 54, size: 18.5, text: validUntilParts.year }] : []),
        { x: 86, size: 19, text: '年' },
        ...(validUntilParts ? [{ x: 114, size: 18.5, text: validUntilParts.month }] : []),
        { x: 138, size: 19, text: '月' },
        ...(validUntilParts ? [{ x: 166, size: 18.5, text: validUntilParts.day }] : []),
        { x: 190, size: 19, text: '日' }
      ];
      dateSvg = items
        .map((item) => {
          return `<text x="${item.x}" y="123" text-anchor="middle" font-size="${item.size}" font-weight="800" fill="#181818">${escapeText(item.text)}</text>`;
        })
        .join('');
    }
    bodySvg =
      `<g clip-path="url(#${escapeAttr(clipId)})">` +
      `<rect width="${spec.width}" height="${spec.height}" fill="#ffffff"/>` +
      `<rect width="${spec.width}" height="${spec.height}" fill="url(#${escapeAttr(paperLatticeId)})"/>` +
      `<g transform="translate(18, 49) scale(0.92)" fill="none" stroke="${paperPatternColor}" stroke-opacity="0.34" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${chariotSvg}<circle cx="148" cy="37" r="14"/><circle cx="148" cy="37" r="11.2"/></g>` +
      renderGlyphs(geometry.glyphs, theme.color, 800, spec.layout, glyphMode) +
      regionSvg +
      validLabelSvg +
      dateSvg +
      `<rect ${buildFrameRectAttrs(spec)} fill="none" stroke="${theme.borderColor}" stroke-width="${theme.borderWidth}"/>` +
      `<rect x="0.3" y="0.3" width="${spec.width - 0.6}" height="${spec.height - 0.6}" rx="${theme.cornerRadius}" fill="none" stroke="#141414" stroke-width="0.6" stroke-opacity="0.55"/>` +
      `</g>`;
  } else if (spec.isEntry) {
    const isMoto = spec.layout === 'paperEntryMotorcycle';
    const bandHeight = isMoto ? 8.2 : 18.5;
    const metaFontSize = isMoto ? 4.3 : 9.4;
    const chariotTransform = isMoto ? 'translate(8, 22) scale(0.36)' : 'translate(18, 52) scale(0.92)';
    const titleTransform = isMoto
      ? `translate(${spec.width / 2}, 18.8) scale(0.145, 0.142)`
      : `translate(${spec.width / 2}, 42.5) scale(0.365, 0.345)`;
    const chariotSvg = CHARIOT_PATHS.map((d) => {
      return `<path d="${d}"/>`;
    }).join('');
    let topDateSvg = '';
    if (hasValidUntil && !validUntilParts) {
      topDateSvg = `<text x="${spec.width * 0.62}" y="${bandHeight * 0.68}" text-anchor="middle" font-size="${metaFontSize}" font-weight="700" fill="#141414">${escapeText(`${validUntil} 前有效`)}</text>`;
    } else {
      const items = [
        ...(validUntilParts ? [{ xr: 0.28, weight: 800, text: validUntilParts.year }] : []),
        { xr: 0.43, weight: 700, text: '年' },
        ...(validUntilParts ? [{ xr: 0.525, weight: 800, text: validUntilParts.month }] : []),
        { xr: 0.61, weight: 700, text: '月' },
        ...(validUntilParts ? [{ xr: 0.685, weight: 800, text: validUntilParts.day }] : []),
        { xr: 0.835, weight: 700, text: '日前有效' }
      ];
      topDateSvg = items
        .map((item) => {
          return `<text x="${spec.width * item.xr}" y="${bandHeight * 0.7}" text-anchor="middle" font-size="${metaFontSize}" font-weight="${item.weight}" fill="#141414">${escapeText(item.text)}</text>`;
        })
        .join('');
    }
    let bottomSvg = '';
    const bottomY = spec.height - bandHeight * 0.32;
    if (spec.isCrossRegion) {
      const crossLabels = [
        { xr: 0.07, text: '自' },
        { xr: 0.33, text: '途经' },
        { xr: 0.66, text: '至' }
      ];
      const crossValues: Array<{ xr: number; text: string; fontSize: number }> = [];
      if (fromText) {
        crossValues.push({ xr: 0.225, text: fromText, fontSize: getEntryCrossFontSize(fromText, isMoto) });
      }
      if (viaText) {
        crossValues.push({ xr: 0.545, text: viaText, fontSize: getEntryCrossFontSize(viaText, isMoto) });
      }
      if (toText) {
        crossValues.push({ xr: 0.835, text: toText, fontSize: getEntryCrossFontSize(toText, isMoto) });
      }
      bottomSvg =
        crossLabels
          .map((item) => {
            return `<text x="${spec.width * item.xr}" y="${bottomY}" font-size="${metaFontSize}" font-weight="700" fill="#141414">${item.text}</text>`;
          })
          .join('') +
        crossValues
          .map((item) => {
            return `<text x="${spec.width * item.xr}" y="${bottomY}" text-anchor="middle" font-size="${item.fontSize}" font-weight="700" fill="#141414">${escapeText(item.text)}</text>`;
          })
          .join('');
    } else {
      bottomSvg =
        `<text x="${spec.width * 0.07}" y="${bottomY}" font-size="${metaFontSize}" font-weight="700" fill="#141414">限定在</text>` +
        (hasRegionText
          ? `<text x="${spec.width * 0.455}" y="${bottomY}" text-anchor="middle" font-size="${getEntryRegionFontSize(regionText, isMoto)}" font-weight="700" fill="#141414">${escapeText(regionText)}</text>`
          : '') +
        `<text x="${spec.width * 0.93}" y="${bottomY}" text-anchor="end" font-size="${metaFontSize}" font-weight="700" fill="#141414">区域内行驶</text>`;
    }
    bodySvg =
      `<g clip-path="url(#${escapeAttr(clipId)})">` +
      `<rect width="${spec.width}" height="${spec.height}" fill="#ffffff"/>` +
      `<rect y="${bandHeight}" width="${spec.width}" height="${spec.height - bandHeight * 2}" fill="url(#${escapeAttr(paperLatticeId)})"/>` +
      `<g transform="${chariotTransform}" fill="none" stroke="${paperPatternColor}" stroke-opacity="0.3" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${chariotSvg}<circle cx="148" cy="37" r="14"/><circle cx="148" cy="37" r="11.2"/></g>` +
      `<rect width="${spec.width}" height="${bandHeight}" fill="url(#${escapeAttr(paperRibbonStripeId)})"/>` +
      `<rect y="${spec.height - bandHeight}" width="${spec.width}" height="${bandHeight}" fill="url(#${escapeAttr(paperRibbonStripeId)})"/>` +
      topDateSvg +
      `<g transform="${titleTransform}"><text text-anchor="middle" dominant-baseline="central" font-size="100" font-weight="900" fill="${theme.accentColor || '#e22f30'}" letter-spacing="18">临时入境</text></g>` +
      renderGlyphs(geometry.glyphs, theme.color, 800, spec.layout, glyphMode) +
      bottomSvg +
      `</g>` +
      `<rect x="0.35" y="0.35" width="${spec.width - 0.7}" height="${spec.height - 0.7}" rx="${theme.cornerRadius}" fill="none" stroke="${paperRibbonColor}" stroke-width="0.7" stroke-opacity="0.75"/>`;
  } else {
    const bgFill = theme.gradientStops ? `url(#${escapeAttr(gradId)})` : theme.background;
    const largeNevGreenSvg =
      spec.type === 'largeNewEnergy' ? '<rect x="136" y="11" width="337" height="118" rx="8" fill="#7bc685"/>' : '';
    const sineSvg = geometry.sinePaths
      .map((d) => {
        return `<path d="${d}" fill="none" stroke="#165a24" stroke-width="0.7" stroke-opacity="0.1"/>`;
      })
      .join('');
    const frameAttrs = buildFrameRectAttrs(spec);
    const embossOuterSvg = theme.emboss
      ? `<rect ${frameAttrs} fill="none" stroke="rgba(0, 0, 0, 0.2)" stroke-width="${theme.borderWidth + 1.4}"/>`
      : '';
    const dashAttr = theme.dashed ? ' stroke-dasharray="12 8"' : '';
    const frameMainSvg = `<rect ${frameAttrs} fill="none" stroke="${theme.borderColor}" stroke-width="${theme.borderWidth}"${dashAttr}/>`;
    const embossInnerSvg = theme.emboss
      ? `<rect ${buildInnerHighlightRectAttrs(spec)} fill="none" stroke="rgba(255, 255, 255, 0.22)" stroke-width="0.6"/>`
      : '';
    const holesSvg = geometry.holes
      .map((hole) => {
        if (hole.width) {
          const fill = theme.holeStyle === 'outlined' ? '#f6f7f9' : '#ffffff';
          const stroke = theme.holeStyle === 'outlined' ? '#5f6670' : 'rgba(0, 0, 0, 0.14)';
          const sw = theme.holeStyle === 'outlined' ? 0.9 : 0.45;
          return `<rect x="${hole.x}" y="${hole.y}" width="${hole.width}" height="${hole.height}" rx="${hole.rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
        }
        const fill = theme.holeStyle === 'outlined' ? '#f6f7f9' : '#f4f6f8';
        const stroke = theme.holeStyle === 'outlined' ? '#5f6670' : 'rgba(0, 0, 0, 0.25)';
        const sw = theme.holeStyle === 'outlined' ? 0.9 : 0.7;
        return `<circle cx="${hole.cx}" cy="${hole.cy}" r="${hole.r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      })
      .join('');
    const sepSvg = geometry.separators
      .map((sep) => {
        return `<rect x="${sep.x}" y="${sep.y}" width="${sep.width}" height="${sep.height}" rx="${sep.rx}" fill="${sep.color}"/>`;
      })
      .join('');
    let emblemSvg = '';
    if (geometry.emblemCenter) {
      const rects = EMBLEM_RECTS.map((r) => {
        return `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" fill="${r[4]}"/>`;
      }).join('');
      emblemSvg =
        `<g transform="translate(${geometry.emblemCenter.cx}, ${geometry.emblemCenter.cy})">` +
        `<g clip-path="url(#${escapeAttr(emblemClipId)})">${rects}` +
        `<path d="M-2.5-13.5H1.5C9.5-13.5 14-7.5 14 0S9.5 13.5 1.5 13.5H-2.5Z" fill="#fff" stroke="#1a1a1a" stroke-width="1.3" stroke-linejoin="round"/>` +
        `<rect x="-2.8" y="-3.2" width="6.5" height="6.4" fill="none" stroke="#1a1a1a" stroke-width="1"/>` +
        `</g><circle r="16.5" fill="none" stroke="#1a1a1a" stroke-width="1"/></g>`;
    }
    bodySvg =
      `<g clip-path="url(#${escapeAttr(clipId)})">` +
      `<rect width="${spec.width}" height="${spec.height}" fill="${bgFill}"/>` +
      largeNevGreenSvg +
      sineSvg +
      embossOuterSvg +
      frameMainSvg +
      embossInnerSvg +
      holesSvg +
      sepSvg +
      emblemSvg +
      renderGlyphs(geometry.glyphs, theme.color, 700, spec.layout, glyphMode) +
      `<rect x="0.5" y="0.5" width="${spec.width - 1}" height="${spec.height - 1}" rx="${theme.cornerRadius}" fill="none" stroke="rgba(0, 0, 0, 0.16)" stroke-width="1"/>` +
      `</g>`;
  }

  const label = escapeAttr(displayTitle);
  return (
    `<svg style="display:block;width:100%;height:100%;" viewBox="0 0 ${spec.width} ${spec.height}" ` +
    `preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">` +
    `<defs>${defsParts.join('')}</defs>${bodySvg}</svg>`
  );
};

/**
 * 生成包含外层容器与完整内联样式的车牌 HTML 字符串（开箱即用，无需额外引入 CSS）。
 */
export const renderLicensePlate = (options: ChinaLicensePlateOptions): string => {
  const side = options.side ?? 'front';
  const geometry = buildGeometry(options.plateNo, options.type, options.color, side);
  const displayTitle = normalizePlateNo(options.plateNo) || (typeof options.plateNo === 'string' ? options.plateNo : '');
  const style = buildContainerStyle(geometry.spec, options.size);
  const svg = renderLicensePlateSvg(options);
  return `<div class="china-license-plate" style="${escapeAttr(style)}" title="${escapeAttr(displayTitle)}">${svg}</div>`;
};

export interface MountedLicensePlate {
  /** 已挂载的车牌根节点 */
  element: HTMLDivElement;
  /** 使用新参数原地更新车牌内容与样式 */
  update: (nextOptions: ChinaLicensePlateOptions) => void;
  /** 从 DOM 中移除车牌节点 */
  destroy: () => void;
}

/**
 * 将车牌挂载到指定的原生 DOM 容器中，返回 update / destroy 控制句柄。
 */
export const mountLicensePlate = (
  container: HTMLElement,
  options: ChinaLicensePlateOptions
): MountedLicensePlate => {
  const fixedIdPrefix = options.idPrefix || nextIdPrefix();
  const root = document.createElement('div');
  root.className = 'china-license-plate';

  const apply = (opts: ChinaLicensePlateOptions): void => {
    const merged: ChinaLicensePlateOptions = { ...opts, idPrefix: opts.idPrefix || fixedIdPrefix };
    const side = merged.side ?? 'front';
    const geometry = buildGeometry(merged.plateNo, merged.type, merged.color, side);
    const displayTitle =
      normalizePlateNo(merged.plateNo) || (typeof merged.plateNo === 'string' ? merged.plateNo : '');
    root.setAttribute('style', buildContainerStyle(geometry.spec, merged.size));
    root.setAttribute('title', displayTitle);
    root.innerHTML = renderLicensePlateSvg(merged);
  };

  apply(options);
  container.appendChild(root);

  return {
    element: root,
    update: apply,
    destroy: () => {
      root.remove();
    }
  };
};
