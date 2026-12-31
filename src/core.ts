export type ChinaLicensePlateSide = 'front' | 'rear';

export type ChinaLicensePlateColor =
  | 'blue'
  | 'yellow'
  | 'white'
  | 'black'
  | 'green'
  | 'yellowGreen'
  | 'gradientGreen'
  | 'unknown';

export type ChinaLicensePlateType =
  | 'largeCar'
  | 'trailer'
  | 'largeNewEnergy'
  | 'smallCar'
  | 'smallNewEnergy'
  | 'embassyCar'
  | 'consulateCar'
  | 'hkMacauCar'
  | 'coachCar'
  | 'policeCar'
  | 'motorcycle'
  | 'lightMotorcycle'
  | 'embassyMotorcycle'
  | 'consulateMotorcycle'
  | 'coachMotorcycle'
  | 'policeMotorcycle'
  | 'lowSpeed'
  | 'tempOrdinaryPassenger'
  | 'tempOrdinaryOther'
  | 'tempTestPassenger'
  | 'tempTestOther'
  | 'tempOversized'
  | 'tempEntryLocalCar'
  | 'tempEntryCrossCar'
  | 'tempEntryLocalMotorcycle'
  | 'tempEntryCrossMotorcycle'
  | 'tractor'
  | 'coachTractor'
  | 'tempTractor'
  | 'unknown';

export interface ChinaLicensePlateOptions {
  /** 车牌号码文本（会自动去除空格、圆点、连字符并转为大写） */
  plateNo: string;
  /** GA 36—2018（含第 1、2 号修改单）号牌类型；传入时优先于 color */
  type?: ChinaLicensePlateType;
  /** 号牌颜色枚举（未传 type 时用于推导类型；黑色会结合 plateNo 自动推断） */
  color?: ChinaLicensePlateColor;
  /** 前后号牌（影响大型汽车单/双行、大型新能源前后孔位及警用汽车圆点/横杠间隔符） */
  side?: ChinaLicensePlateSide;
  /** 车牌宽度（px），高度按标准比例等比缩放；不传时自适应父容器宽高 */
  size?: number;
  /**
   * 有效期文本（仅对纸质临时行驶车号牌、临时入境号牌生效；金属号牌忽略）。
   * 支持 YYYY-MM-DD / YYYY.MM.DD / YYYY/MM/DD / YYYY年MM月DD日，会自动拆分填入预印“年 / 月 / 日”前的空白处。
   */
  validUntil?: string;
  /**
   * 行驶区域文本（仅对试验用/特型临时行驶车号牌、区域内临时入境号牌生效；普通临牌、跨区域临时入境与金属号牌忽略）。
   * 会填入预印的“限定在”与“区域内行驶”之间的空白处。
   */
  regionText?: string;
  /** 跨区域临时入境号牌底栏“自”后的起点地名（仅对跨区域临时入境号牌生效） */
  fromText?: string;
  /** 跨区域临时入境号牌底栏“途经”后的途经地名（仅对跨区域临时入境号牌生效） */
  viaText?: string;
  /** 跨区域临时入境号牌底栏“至”后的终点地名（仅对跨区域临时入境号牌生效） */
  toText?: string;
  /** 可选的 SVG defs ID 前缀（不传则自动生成递增唯一 ID，避免同页多张车牌冲突） */
  idPrefix?: string;
}

export type PlateLayout =
  | 'singleRow'
  | 'doubleRow'
  | 'newEnergy'
  | 'motorcycle'
  | 'embassyMotorcycle'
  | 'lowSpeed'
  | 'tractor'
  | 'paperTemp'
  | 'paperEntry'
  | 'paperEntryMotorcycle'
  | 'unknown';

export type GradientStop = [string, string];

export interface PlateTheme {
  background: string;
  gradientStops?: GradientStop[];
  color: string;
  borderColor: string;
  separatorColor: string;
  accentColor?: string;
  ribbonColor?: string;
  patternColor?: string;
  borderInset: number;
  borderWidth: number;
  cornerRadius: number;
  innerCornerRadius: number;
  emboss?: boolean;
  dashed?: boolean;
  holes?: boolean;
  holeStyle?: 'solid' | 'outlined';
}

export interface PlateSpec {
  type: ChinaLicensePlateType;
  layout: PlateLayout;
  width: number;
  height: number;
  theme: PlateTheme;
  suffix?: string;
  isCrossRegion?: boolean;
  showRegion?: boolean;
  isEntry?: boolean;
  isPaper?: boolean;
}

export interface PlateGlyph {
  key: string;
  char: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
  isCjk?: boolean;
}

export interface PlateHole {
  key: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  rx?: number;
  cx?: number;
  cy?: number;
  r?: number;
}

export interface PlateSeparator {
  x: number;
  y: number;
  width: number;
  height: number;
  rx: number;
  color: string;
}

export interface PlateGeometry {
  spec: PlateSpec;
  glyphs: PlateGlyph[];
  holes: PlateHole[];
  separators: PlateSeparator[];
  emblemCenter?: { cx: number; cy: number };
  sinePaths: string[];
}

export const CJK_RE = /[\u4e00-\u9fff]/;
export const SPECIAL_SUFFIXES = ['使', '领', '警', '学', '挂', '港', '澳', '试', '超', '临'];
export const VALID_DATE_RE = /^\s*(\d{4})\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})\s*日?\s*$/;

// [x, y, width, height, fill]
export const EMBLEM_RECTS: Array<[number, number, number, number, string]> = [
  [-17, -17, 17, 11.5, '#35abd1'],
  [-17, -10.5, 11, 4.5, '#df3c72'],
  [-17, -5.5, 17, 11, '#da8243'],
  [-17, 5.5, 17, 11.5, '#49ab48'],
  [-17, -5.6, 15, 2.4, '#fff'],
  [-17, -5.9, 15, 0.6, '#1a1a1a'],
  [-17, -3.2, 15, 0.6, '#1a1a1a'],
  [-17, 3.2, 15, 2.4, '#fff'],
  [-17, 2.9, 15, 0.6, '#1a1a1a'],
  [-17, 5.6, 15, 0.6, '#1a1a1a']
];

export const CHARIOT_PATHS = [
  'M16 34 Q20 19 32 15 Q38 13 42 18 L46 15 Q52 13 55 21 Q58 29 52 38 L44 37 L42 46 M30 37 L27 47 M22 36 L17 45',
  'M52 34 Q57 20 69 17 Q76 16 80 23 Q86 24 91 31 L93 38 L83 38 L81 47 M68 38 L66 48 M60 36 L55 46',
  'M40 31 L118 32',
  'M112 32 L116 20 L166 20 L168 35 L112 35 Z',
  'M108 16 Q142 3 182 14',
  'M142 8 L142 22',
  'M148 25.8 L148 48.2 M136.8 37 L159.2 37 M140 29 L156 45 M156 29 L140 45'
];

const METAL_BASE: Partial<PlateTheme> = { emboss: true, holes: true, holeStyle: 'solid' };
const MOTO_OVERRIDE: Partial<PlateTheme> = { borderInset: 2, borderWidth: 2, cornerRadius: 8, innerCornerRadius: 6 };
const NEV_BASE: Partial<PlateTheme> = {
  color: '#141414',
  borderColor: '#141414',
  separatorColor: '#141414',
  borderInset: 4,
  borderWidth: 4,
  emboss: false,
  holes: true
};

const makeTheme = (base: Partial<PlateTheme>, override: Partial<PlateTheme>): PlateTheme => {
  return {
    background: '#141414',
    color: '#ffffff',
    borderColor: '#ffffff',
    separatorColor: '#ffffff',
    borderInset: 3,
    borderWidth: 3,
    cornerRadius: 10,
    innerCornerRadius: 7,
    ...base,
    ...override
  };
};

// GA 36—2018 图 1~5 / 附录 B 配色（纸质临牌底纹采样自第 1 号修改单官方图）
const BLUE_THEME = makeTheme(METAL_BASE, {
  background: '#16429e',
  gradientStops: [
    ['0%', '#1e4db3'],
    ['55%', '#16429e'],
    ['100%', '#113684']
  ]
});
const YELLOW_THEME = makeTheme(METAL_BASE, {
  background: '#f7c600',
  gradientStops: [
    ['0%', '#ffd217'],
    ['55%', '#f7c400'],
    ['100%', '#eab300']
  ],
  color: '#141414',
  borderColor: '#141414',
  separatorColor: '#141414'
});
const WHITE_THEME = makeTheme(METAL_BASE, {
  background: '#fafafa',
  gradientStops: [
    ['0%', '#ffffff'],
    ['100%', '#f0f1f3']
  ],
  color: '#141414',
  borderColor: '#141414',
  separatorColor: '#141414',
  accentColor: '#d9001b',
  holeStyle: 'outlined'
});
const BLACK_THEME = makeTheme(METAL_BASE, {
  gradientStops: [
    ['0%', '#222222'],
    ['60%', '#141414'],
    ['100%', '#0b0b0b']
  ]
});
const GREEN_THEME = makeTheme(METAL_BASE, {
  background: '#0f7d46',
  gradientStops: [
    ['0%', '#169153'],
    ['60%', '#0f7d46'],
    ['100%', '#0b6639']
  ],
  borderInset: 3,
  borderWidth: 3,
  cornerRadius: 10,
  innerCornerRadius: 7
});
const LARGE_NEV_THEME = makeTheme(NEV_BASE, { background: '#eca748', holeStyle: 'solid' });
const SMALL_NEV_THEME = makeTheme(NEV_BASE, {
  background: '#7ec686',
  holeStyle: 'outlined',
  gradientStops: [
    ['0%', '#ffffff'],
    ['16%', '#fefefe'],
    ['30%', '#ecf6ed'],
    ['50%', '#c7e4c6'],
    ['70%', '#9ad09c'],
    ['88%', '#7ec686'],
    ['100%', '#7ec686']
  ]
});
const UNKNOWN_THEME = makeTheme(
  {},
  {
    background: '#efefef',
    color: '#5c6470',
    borderColor: '#9aa3af',
    separatorColor: '#5c6470',
    borderInset: 4,
    borderWidth: 3,
    dashed: true
  }
);
const PAPER_BASE: Partial<PlateTheme> = {
  background: '#ffffff',
  color: '#141414',
  borderColor: '#141414',
  separatorColor: '#141414',
  accentColor: '#e22f30',
  borderInset: 2.2,
  borderWidth: 1.35,
  cornerRadius: 4,
  innerCornerRadius: 3
};
const PAPER_BLUE = makeTheme(PAPER_BASE, { ribbonColor: '#76cbe2', patternColor: '#50abd8' });
const PAPER_BROWN = makeTheme(PAPER_BASE, { ribbonColor: '#d4b29e', patternColor: '#c3936f' });
const TEMP_TRACTOR_THEME = makeTheme(
  {},
  {
    background: '#ffffff',
    color: '#141414',
    borderColor: '#141414',
    separatorColor: '#141414',
    borderInset: 3,
    borderWidth: 3,
    cornerRadius: 10,
    innerCornerRadius: 7,
    holes: false
  }
);

const makeSpec = (
  type: ChinaLicensePlateType,
  layout: PlateLayout,
  width: number,
  height: number,
  theme: PlateTheme,
  extra?: Partial<PlateSpec>
): PlateSpec => {
  return { type, layout, width, height, theme, ...extra };
};

export const getSpec = (type: ChinaLicensePlateType, side: ChinaLicensePlateSide): PlateSpec => {
  if (type === 'largeCar') {
    return side === 'rear'
      ? makeSpec(type, 'doubleRow', 440, 220, YELLOW_THEME)
      : makeSpec(type, 'singleRow', 440, 140, YELLOW_THEME);
  }
  if (type === 'trailer') {
    return makeSpec(type, 'doubleRow', 440, 220, YELLOW_THEME, { suffix: '挂' });
  }
  if (type === 'largeNewEnergy') {
    return makeSpec(type, 'newEnergy', 480, 140, LARGE_NEV_THEME);
  }
  if (type === 'smallCar') {
    return makeSpec(type, 'singleRow', 440, 140, BLUE_THEME);
  }
  if (type === 'smallNewEnergy') {
    return makeSpec(type, 'newEnergy', 480, 140, SMALL_NEV_THEME);
  }
  if (type === 'embassyCar') {
    return makeSpec(type, 'singleRow', 440, 140, BLACK_THEME, { suffix: '使' });
  }
  if (type === 'consulateCar') {
    return makeSpec(type, 'singleRow', 440, 140, BLACK_THEME, { suffix: '领' });
  }
  if (type === 'hkMacauCar') {
    return makeSpec(type, 'singleRow', 440, 140, BLACK_THEME);
  }
  if (type === 'coachCar') {
    return makeSpec(type, 'singleRow', 440, 140, YELLOW_THEME, { suffix: '学' });
  }
  if (type === 'policeCar') {
    return makeSpec(type, 'singleRow', 440, 140, WHITE_THEME, { suffix: '警' });
  }
  if (type === 'motorcycle') {
    return makeSpec(type, 'motorcycle', 220, 140, makeTheme(YELLOW_THEME, MOTO_OVERRIDE));
  }
  if (type === 'lightMotorcycle') {
    return makeSpec(type, 'motorcycle', 220, 140, makeTheme(BLUE_THEME, MOTO_OVERRIDE));
  }
  if (type === 'embassyMotorcycle') {
    return makeSpec(type, 'embassyMotorcycle', 220, 140, makeTheme(BLACK_THEME, MOTO_OVERRIDE), { suffix: '使' });
  }
  if (type === 'consulateMotorcycle') {
    return makeSpec(type, 'motorcycle', 220, 140, makeTheme(BLACK_THEME, MOTO_OVERRIDE), { suffix: '领' });
  }
  if (type === 'coachMotorcycle') {
    return makeSpec(type, 'motorcycle', 220, 140, makeTheme(YELLOW_THEME, MOTO_OVERRIDE), { suffix: '学' });
  }
  if (type === 'policeMotorcycle') {
    return makeSpec(type, 'motorcycle', 220, 140, makeTheme(WHITE_THEME, MOTO_OVERRIDE), { suffix: '警' });
  }
  if (type === 'lowSpeed') {
    return makeSpec(type, 'lowSpeed', 300, 165, YELLOW_THEME);
  }
  if (type === 'tempOrdinaryPassenger' || type === 'tempOrdinaryOther') {
    return makeSpec(type, 'paperTemp', 220, 140, PAPER_BLUE, {
      isPaper: true,
      isCrossRegion: false,
      showRegion: false
    });
  }
  if (type === 'tempTestPassenger' || type === 'tempTestOther' || type === 'tempOversized') {
    const suffix = type === 'tempOversized' ? '超' : '试';
    return makeSpec(type, 'paperTemp', 220, 140, PAPER_BROWN, {
      suffix,
      isPaper: true,
      isCrossRegion: false,
      showRegion: true
    });
  }
  if (type === 'tempEntryLocalCar') {
    return makeSpec(type, 'paperEntry', 220, 140, makeTheme(PAPER_BLUE, { cornerRadius: 8, innerCornerRadius: 6 }), {
      isPaper: true,
      isEntry: true,
      isCrossRegion: false
    });
  }
  if (type === 'tempEntryCrossCar') {
    return makeSpec(type, 'paperEntry', 220, 140, makeTheme(PAPER_BROWN, { cornerRadius: 8, innerCornerRadius: 6 }), {
      isPaper: true,
      isEntry: true,
      isCrossRegion: true
    });
  }
  if (type === 'tempEntryLocalMotorcycle') {
    return makeSpec(type, 'paperEntryMotorcycle', 88, 60, PAPER_BLUE, {
      isPaper: true,
      isEntry: true,
      isCrossRegion: false
    });
  }
  if (type === 'tempEntryCrossMotorcycle') {
    return makeSpec(type, 'paperEntryMotorcycle', 88, 60, PAPER_BROWN, {
      isPaper: true,
      isEntry: true,
      isCrossRegion: true
    });
  }
  if (type === 'tractor') {
    return makeSpec(type, 'tractor', 300, 165, GREEN_THEME);
  }
  if (type === 'coachTractor') {
    return makeSpec(type, 'tractor', 300, 165, GREEN_THEME, { suffix: '学' });
  }
  if (type === 'tempTractor') {
    return makeSpec(type, 'tractor', 300, 165, TEMP_TRACTOR_THEME, { suffix: '临', isPaper: true });
  }
  return makeSpec('unknown', 'unknown', 440, 140, UNKNOWN_THEME);
};

const COLOR_TYPE_MAP: Record<Exclude<ChinaLicensePlateColor, 'black'>, ChinaLicensePlateType> = {
  blue: 'smallCar',
  yellow: 'largeCar',
  white: 'policeCar',
  green: 'tractor',
  yellowGreen: 'largeNewEnergy',
  gradientGreen: 'smallNewEnergy',
  unknown: 'unknown'
};

export const normalizePlateNo = (plateNo: unknown): string => {
  if (typeof plateNo !== 'string') {
    return '';
  }
  return plateNo
    .trim()
    .toUpperCase()
    .replace(/[·.\-\s]/g, '');
};

const inferTypeByColor = (color: ChinaLicensePlateColor, raw: string): ChinaLicensePlateType => {
  if (color !== 'black') {
    return COLOR_TYPE_MAP[color];
  }
  if (raw.endsWith('港') || raw.endsWith('澳')) {
    return 'hkMacauCar';
  }
  if (raw.endsWith('领')) {
    return 'consulateCar';
  }
  if (Array.from(raw)[1] === '领') {
    return 'consulateMotorcycle';
  }
  return 'embassyCar';
};

const takeSuffix = (value: string, expected?: string): { body: string; suffix: string } => {
  if (expected && value.endsWith(expected)) {
    return { body: value.slice(0, -expected.length), suffix: expected };
  }
  const last = value.slice(-1);
  if (SPECIAL_SUFFIXES.includes(last)) {
    return { body: value.slice(0, -1), suffix: last };
  }
  return { body: value, suffix: '' };
};

const makeGlyph = (
  key: string,
  char: string,
  x: number,
  y: number,
  width: number,
  height: number,
  color?: string
): PlateGlyph => {
  return { key, char, x, y, width, height, color, isCjk: CJK_RE.test(char) };
};

const makeDistributedRow = (
  chars: string[],
  startX: number,
  endX: number,
  y: number,
  height: number,
  preferredGap: number,
  prefix: string,
  colorFn?: (char: string, index: number) => string | undefined
): PlateGlyph[] => {
  if (!chars.length) {
    return [];
  }
  const span = endX - startX;
  const gap = chars.length > 1 ? Math.min(preferredGap, (span * 0.25) / (chars.length - 1)) : 0;
  const w = (span - gap * (chars.length - 1)) / chars.length;
  return chars.map((char, i) => {
    return makeGlyph(
      `${prefix}-${i}`,
      char,
      startX + i * (w + gap),
      y,
      w,
      height,
      colorFn ? colorFn(char, i) : undefined
    );
  });
};

const makeSlotHole = (key: string, x: number, centerY: number, width = 15, height = 8): PlateHole => {
  return { key, x, y: centerY - height / 2, width, height, rx: height / 2 };
};

// leftCenterX 为左侧腰孔左半圆圆心 X（GA 36—2018 标注 15 为两半圆圆心距、两端 R4 → 总宽 23、总高 8）
const makeCarHoles = (w: number, h: number, leftCenterX: number): PlateHole[] => {
  const lx = leftCenterX - 4;
  const rx = w - leftCenterX - 19;
  return [
    makeSlotHole('tl', lx, 12.5, 23, 8),
    makeSlotHole('tr', rx, 12.5, 23, 8),
    makeSlotHole('bl', lx, h - 12.5, 23, 8),
    makeSlotHole('br', rx, h - 12.5, 23, 8)
  ];
};

const buildSinePath = (x: number, baseY: number, width: number): string => {
  const parts: string[] = [];
  for (let offset = 0; offset <= width; offset += 3) {
    const py = baseY + Math.sin((offset / 30) * Math.PI * 2) * 3.8;
    parts.push(`${offset === 0 ? 'M' : 'L'} ${(x + offset).toFixed(1)} ${py.toFixed(2)}`);
  }
  return parts.join(' ');
};

export const buildGeometry = (
  plateNo: unknown,
  typeProp: ChinaLicensePlateType | undefined,
  colorProp: ChinaLicensePlateColor | undefined,
  side: ChinaLicensePlateSide
): PlateGeometry => {
  const raw = normalizePlateNo(plateNo);
  const safeColor: ChinaLicensePlateColor =
    colorProp && (colorProp === 'black' || colorProp in COLOR_TYPE_MAP) ? colorProp : 'unknown';
  const resolvedType = typeProp || inferTypeByColor(safeColor, raw);
  const spec = getSpec(resolvedType, side);
  const base: PlateGeometry = { spec, glyphs: [], holes: [], separators: [], sinePaths: [] };
  if (!raw) {
    return base;
  }

  if (spec.layout === 'unknown') {
    base.glyphs = makeDistributedRow(Array.from(raw), 28, 412, 30, 80, 10, 'uk');
    return base;
  }

  if (spec.layout === 'paperTemp') {
    base.glyphs = makeDistributedRow(Array.from(raw), 9, 211, 13.5, 60, 3.5, 'pt');
    return base;
  }

  if (spec.isEntry) {
    const isMoto = spec.layout === 'paperEntryMotorcycle';
    const startX = isMoto ? 3.8 : 8.5;
    base.glyphs = makeDistributedRow(
      Array.from(raw),
      startX,
      spec.width - startX,
      isMoto ? 26 : 60,
      isMoto ? 22 : 52,
      isMoto ? 1.4 : 3.5,
      'pe'
    );
    return base;
  }

  const { body, suffix } = takeSuffix(raw, spec.suffix);
  const chars = Array.from(body);

  if (spec.layout === 'singleRow') {
    base.holes = makeCarHoles(spec.width, spec.height, 100);
    const full = suffix ? [...chars, suffix] : chars;
    const colorOf = (char: string, i: number): string | undefined => {
      if (spec.type === 'policeCar' && char === '警' && i === full.length - 1) {
        return spec.theme.accentColor;
      }
      return undefined;
    };
    if (full.length === 7) {
      let split = 2;
      let gap = 12;
      let sepW = 10;
      let sepH = 10;
      let sepY = 65;
      let sepRx = 5;
      if (spec.type === 'embassyCar') {
        split = 3;
      } else if (spec.type === 'consulateCar') {
        split = 4;
      } else if (spec.type === 'policeCar') {
        split = 1;
        if (side === 'rear') {
          gap = 9;
          sepW = 16;
          sepRx = 1.5;
        } else {
          gap = 10;
          sepW = 14;
          sepH = 14;
          sepY = 63;
          sepRx = 7;
        }
      }
      let x = 15.5;
      base.glyphs = full.map((char, i) => {
        if (i === split) {
          x += gap;
          base.separators.push({
            x,
            y: sepY,
            width: sepW,
            height: sepH,
            rx: sepRx,
            color: spec.theme.separatorColor
          });
          x += sepW + gap;
        } else if (i > 0) {
          x += 12;
        }
        const g = makeGlyph(`sr-${i}`, char, x, 25, 45, 90, colorOf(char, i));
        x += 45;
        return g;
      });
    } else {
      base.glyphs = makeDistributedRow(full, 18, 422, 25, 90, 10, 'sr', colorOf);
    }
    return base;
  }

  if (spec.layout === 'newEnergy') {
    base.holes = makeCarHoles(spec.width, spec.height, spec.type === 'largeNewEnergy' && side === 'rear' ? 105 : 120);
    base.sinePaths = [buildSinePath(6, 105.5, spec.width - 12), buildSinePath(6, 112.5, spec.width - 12)];
    const head = chars.slice(0, 2);
    const serial = chars.slice(2);
    base.emblemCenter = head.length ? { cx: 137, cy: 70 } : undefined;
    if (head.length === 2 && serial.length === 6) {
      base.glyphs = [
        makeGlyph('nh-0', head[0], 15.5, 25, 45, 90),
        makeGlyph('nh-1', head[1], 69.5, 25, 43, 90),
        ...serial.map((char, i) => {
          return makeGlyph(`ns-${i}`, char, 161.5 + i * 52, 25, 43, 90);
        })
      ];
    } else {
      base.glyphs = [
        ...makeDistributedRow(head, 15.5, 112.5, 25, 90, 9, 'nh'),
        ...makeDistributedRow(serial, 161.5, 464.5, 25, 90, 9, 'ns')
      ];
    }
    return base;
  }

  if (spec.layout === 'doubleRow') {
    base.holes = makeCarHoles(spec.width, spec.height, 85);
    const topLeft = chars.slice(0, 1);
    const topRight = chars.slice(1, 2);
    const bottom = suffix ? [...chars.slice(2), suffix] : chars.slice(2);
    if (topLeft.length === 1 && topRight.length === 1) {
      base.separators.push({ x: 215, y: 39.5, width: 10, height: 10, rx: 5, color: spec.theme.separatorColor });
      base.glyphs.push(makeGlyph('dt-0', topLeft[0], 110, 15, 80, 60), makeGlyph('dt-1', topRight[0], 250, 15, 80, 60));
    } else {
      base.glyphs.push(...makeDistributedRow([...topLeft, ...topRight], 90, 350, 15, 60, 24, 'dt'));
    }
    base.glyphs.push(
      ...(bottom.length === 5
        ? bottom.map((c, i) => {
            return makeGlyph(`db-${i}`, c, 27.5 + i * 80, 90, 65, 110);
          })
        : makeDistributedRow(bottom, 27.5, 412.5, 90, 110, 15, 'db'))
    );
    return base;
  }

  if (spec.layout === 'embassyMotorcycle') {
    base.holes = [
      { key: 'tl', cx: 25, cy: 12.5, r: 3.5 },
      { key: 'tr', cx: 195, cy: 12.5, r: 3.5 }
    ];
    const top = chars.slice(0, 3);
    const bottom = chars.slice(3);
    base.glyphs = [
      ...(top.length === 3
        ? top.map((c, i) => {
            return makeGlyph(`et-${i}`, c, 15 + i * 47.5, 24, 35, 48);
          })
        : makeDistributedRow(top, 15, 145, 24, 48, 12.5, 'et')),
      ...(bottom.length === 3
        ? bottom.map((c, i) => {
            return makeGlyph(`eb-${i}`, c, 15 + i * 47.5, 82, 35, 48);
          })
        : makeDistributedRow(bottom, 15, 145, 82, 48, 12.5, 'eb')),
      ...(suffix ? [makeGlyph('em', suffix, 160, 32, 45, 90)] : [])
    ];
    return base;
  }

  if (spec.layout === 'motorcycle') {
    base.holes = [
      { key: 'tl', cx: 25, cy: 12.5, r: 3.5 },
      { key: 'tr', cx: 195, cy: 12.5, r: 3.5 }
    ];
    const isConsulate = spec.type === 'consulateMotorcycle';
    const rawChars = Array.from(raw);
    let topLeft = chars.slice(0, 1);
    let topRight = chars.slice(1, 2);
    let bottom = suffix ? [...chars.slice(2), suffix] : chars.slice(2);
    if (isConsulate) {
      if (rawChars[1] === '领') {
        topLeft = rawChars.slice(0, 1);
        topRight = ['领'];
        bottom = rawChars.slice(2);
      } else if (rawChars.length >= 2 && rawChars[rawChars.length - 1] === '领') {
        topLeft = rawChars.slice(0, 1);
        topRight = ['领'];
        bottom = rawChars.slice(1, -1);
      } else {
        topLeft = rawChars.slice(0, 1);
        topRight = rawChars.slice(1, 2);
        bottom = rawChars.slice(2);
      }
    }
    const isPolice = spec.type === 'policeMotorcycle';
    const dotSize = isPolice ? 14 : 10;
    const colorOf = (char: string, i: number): string | undefined => {
      if (isPolice && char === '警' && i === bottom.length - 1) {
        return spec.theme.accentColor;
      }
      return undefined;
    };
    if (topLeft.length === 1 && topRight.length === 1) {
      base.separators.push({
        x: isPolice ? 103 : 105,
        y: isPolice ? 28 : 30,
        width: dotSize,
        height: dotSize,
        rx: dotSize / 2,
        color: spec.theme.separatorColor
      });
      base.glyphs.push(makeGlyph('mt-0', topLeft[0], 45, 10, 50, 50), makeGlyph('mt-1', topRight[0], 125, 10, 50, 50));
    } else {
      base.glyphs.push(...makeDistributedRow([...topLeft, ...topRight], 42, 178, 10, 50, 14, 'mt'));
    }
    base.glyphs.push(
      ...(bottom.length === 5
        ? bottom.map((c, i) => {
            return makeGlyph(`mb-${i}`, c, 15 + i * 40, 70, 30, 60, colorOf(c, i));
          })
        : makeDistributedRow(bottom, 15, 205, 70, 60, 8, 'mb', colorOf))
    );
    return base;
  }

  if (spec.layout === 'lowSpeed') {
    base.holes = [makeSlotHole('tl', 11, 12.5, 23, 8), makeSlotHole('tr', 266, 12.5, 23, 8)];
    const topLeft = chars.slice(0, 1);
    const topRight = chars.slice(1, 2);
    const bottom = suffix ? [...chars.slice(2), suffix] : chars.slice(2);
    if (topLeft.length === 1 && topRight.length === 1) {
      base.separators.push({ x: 145, y: 27, width: 10, height: 10, rx: 5, color: spec.theme.separatorColor });
      base.glyphs.push(makeGlyph('lt-0', topLeft[0], 70, 10, 55, 45), makeGlyph('lt-1', topRight[0], 175, 10, 55, 45));
    } else {
      base.glyphs.push(...makeDistributedRow([...topLeft, ...topRight], 60, 240, 10, 45, 20, 'lt'));
    }
    base.glyphs.push(
      ...(bottom.length === 5
        ? bottom.map((c, i) => {
            return makeGlyph(`lb-${i}`, c, 13.5 + i * 57, 65, 45, 90);
          })
        : makeDistributedRow(bottom, 13.5, 286.5, 65, 90, 12, 'lb'))
    );
    return base;
  }

  // 拖拉机（NY 345.1—2005 图 1 / 图 2 / 图 3：300×165，4-R10）
  // 上部腰孔中心距 10、两端 R4 → 总尺寸 18×8（左缘 x=16 / 266，cy=17.5）；下部圆孔 ∅7 距内框上缘 8 → cy=152.5
  base.holes = spec.theme.holes
    ? [
        makeSlotHole('tl', 16, 17.5, 18, 8),
        makeSlotHole('tr', 266, 17.5, 18, 8),
        { key: 'bl', cx: 64.5, cy: 152.5, r: 3.5 },
        { key: 'br', cx: 235.5, cy: 152.5, r: 3.5 }
      ]
    : [];
  const topLeft = chars.slice(0, 1);
  const topRight = chars.slice(1, 3);
  const bottom = suffix ? [...chars.slice(3), suffix] : chars.slice(3);
  base.glyphs = [
    ...(topLeft.length === 1 && topRight.length === 2
      ? [
          makeGlyph('tt-0', topLeft[0], 65, 10, 45, 45),
          makeGlyph('tt-1', topRight[0], 160, 10, 30, 45),
          makeGlyph('tt-2', topRight[1], 205, 10, 30, 45)
        ]
      : makeDistributedRow([...topLeft, ...topRight], 65, 235, 10, 45, 15, 'tt')),
    ...(bottom.length === 5
      ? bottom.map((c, i) => {
          return makeGlyph(`tb-${i}`, c, 13.5 + i * 57, 65, 45, 90);
        })
      : makeDistributedRow(bottom, 13.5, 286.5, 65, 90, 12, 'tb'))
  ];
  return base;
};
