import {
  mountLicensePlate,
  type ChinaLicensePlateColor,
  type ChinaLicensePlateGlyphMode,
  type ChinaLicensePlateOptions,
  type ChinaLicensePlateSide,
  type ChinaLicensePlateType,
  type MountedLicensePlate
} from '../src/index';

interface Sample {
  key: string;
  plateNo: string;
  name: string;
  subLabel: string;
  swatch?: string;
  type?: ChinaLicensePlateType;
  color?: ChinaLicensePlateColor;
  side?: ChinaLicensePlateSide;
  validUntil?: string;
  regionText?: string;
  fromText?: string;
  viaText?: string;
  toText?: string;
}

type CodeMode = 'mount' | 'html' | 'svg';

const ALL_TYPES: Array<{ value: ChinaLicensePlateType; name: string }> = [
  { value: 'smallCar', name: '小型汽车号牌' },
  { value: 'largeCar', name: '大型汽车号牌' },
  { value: 'trailer', name: '挂车号牌' },
  { value: 'smallNewEnergy', name: '小型新能源汽车号牌' },
  { value: 'largeNewEnergy', name: '大型新能源汽车号牌' },
  { value: 'coachCar', name: '教练汽车号牌' },
  { value: 'policeCar', name: '警用汽车号牌' },
  { value: 'embassyCar', name: '使馆汽车号牌' },
  { value: 'consulateCar', name: '领馆汽车号牌' },
  { value: 'hkMacauCar', name: '港澳入出境车号牌' },
  { value: 'motorcycle', name: '普通摩托车号牌' },
  { value: 'lightMotorcycle', name: '轻便摩托车号牌' },
  { value: 'embassyMotorcycle', name: '使馆摩托车号牌' },
  { value: 'consulateMotorcycle', name: '领馆摩托车号牌' },
  { value: 'coachMotorcycle', name: '教练摩托车号牌' },
  { value: 'policeMotorcycle', name: '警用摩托车号牌' },
  { value: 'lowSpeed', name: '低速车号牌' },
  { value: 'tractor', name: '拖拉机号牌' },
  { value: 'coachTractor', name: '教练拖拉机号牌' },
  { value: 'tempTractor', name: '临时行驶拖拉机号牌' },
  { value: 'tempOrdinaryPassenger', name: '普通机动车临时行驶车号牌（载客）' },
  { value: 'tempOrdinaryOther', name: '普通机动车临时行驶车号牌（非载客）' },
  { value: 'tempTestPassenger', name: '试验用机动车临时行驶车号牌（载客）' },
  { value: 'tempTestOther', name: '试验用机动车临时行驶车号牌（非载客）' },
  { value: 'tempOversized', name: '特型机动车临时行驶车号牌' },
  { value: 'tempEntryLocalCar', name: '临时入境汽车号牌（区域内）' },
  { value: 'tempEntryCrossCar', name: '临时入境汽车号牌（跨区域）' },
  { value: 'tempEntryLocalMotorcycle', name: '临时入境摩托车号牌（区域内）' },
  { value: 'tempEntryCrossMotorcycle', name: '临时入境摩托车号牌（跨区域）' },
  { value: 'unknown', name: '未知号牌' }
];

const HERO_SAMPLES: Sample[] = [
  { key: 'h-small', plateNo: '京AF0236', type: 'smallCar', name: '小型汽车号牌', subLabel: 'type="smallCar"' },
  {
    key: 'h-nev',
    plateNo: '京AD12345',
    type: 'smallNewEnergy',
    name: '小型新能源汽车号牌',
    subLabel: 'type="smallNewEnergy"'
  },
  {
    key: 'h-police',
    plateNo: '京A0006警',
    type: 'policeCar',
    side: 'rear',
    name: '警用汽车号牌（后）',
    subLabel: 'type="policeCar" side="rear"'
  },
  {
    key: 'h-large-nev',
    plateNo: '京A12345D',
    type: 'largeNewEnergy',
    side: 'rear',
    name: '大型新能源汽车号牌（后）',
    subLabel: 'type="largeNewEnergy" side="rear"'
  },
  {
    key: 'h-embassy',
    plateNo: '224578使',
    type: 'embassyCar',
    name: '使馆汽车号牌',
    subLabel: 'type="embassyCar"'
  }
];

const PRESETS: Array<{ label: string; sample: Sample }> = [
  {
    label: '小型新能源',
    sample: {
      key: 'p-nev',
      plateNo: '京AD12345',
      type: 'smallNewEnergy',
      name: '小型新能源汽车号牌',
      subLabel: 'type="smallNewEnergy"'
    }
  },
  {
    label: '小型汽车',
    sample: { key: 'p-small', plateNo: '京AF0236', type: 'smallCar', name: '小型汽车号牌', subLabel: 'type="smallCar"' }
  },
  {
    label: '大型后牌',
    sample: {
      key: 'p-large-r',
      plateNo: '京AF0236',
      type: 'largeCar',
      side: 'rear',
      name: '大型汽车号牌（后）',
      subLabel: 'type="largeCar" side="rear"'
    }
  },
  {
    label: '警用后牌',
    sample: {
      key: 'p-police',
      plateNo: '京A0006警',
      type: 'policeCar',
      side: 'rear',
      name: '警用汽车号牌（后）',
      subLabel: 'type="policeCar" side="rear"'
    }
  },
  {
    label: '普通临牌',
    sample: {
      key: 'p-temp',
      plateNo: '京A00001',
      type: 'tempOrdinaryPassenger',
      validUntil: '2026-12-31',
      name: '普通机动车临时行驶车号牌',
      subLabel: 'type="tempOrdinaryPassenger"'
    }
  },
  {
    label: '试验临牌',
    sample: {
      key: 'p-test',
      plateNo: '京A0000试',
      type: 'tempTestPassenger',
      validUntil: '2026-12-31',
      regionText: '北京市',
      name: '试验用机动车临时行驶车号牌',
      subLabel: 'type="tempTestPassenger"'
    }
  },
  {
    label: '跨区域入境',
    sample: {
      key: 'p-entry',
      plateNo: '京A00001',
      type: 'tempEntryCrossCar',
      validUntil: '2026-12-31',
      fromText: '凭祥',
      viaText: '南宁',
      toText: '广州',
      name: '临时入境汽车号牌（跨区域）',
      subLabel: 'type="tempEntryCrossCar"'
    }
  }
];

const GALLERY_GROUPS: Array<{ key: string; tab: string; title: string; desc: string; items: Sample[] }> = [
  {
    key: 'car',
    tab: '汽车与新能源',
    title: '汽车金属号牌与新能源汽车号牌',
    desc: '依据 GA 36—2018 表 1 及第 2 号修改单（含纯电 P / 非纯电 L 与雄安新区 X 示例）',
    items: [
      { key: 'smallCar', plateNo: '京AF0236', type: 'smallCar', name: '小型汽车号牌', subLabel: 'type="smallCar"' },
      {
        key: 'largeCar-f',
        plateNo: '京AF0236',
        type: 'largeCar',
        side: 'front',
        name: '大型汽车号牌（前）',
        subLabel: 'type="largeCar" side="front"'
      },
      {
        key: 'largeCar-r',
        plateNo: '京AF0236',
        type: 'largeCar',
        side: 'rear',
        name: '大型汽车号牌（后）',
        subLabel: 'type="largeCar" side="rear"'
      },
      { key: 'trailer', plateNo: '京AF023挂', type: 'trailer', name: '挂车号牌', subLabel: 'type="trailer"' },
      { key: 'coachCar', plateNo: '京AF023学', type: 'coachCar', name: '教练汽车号牌', subLabel: 'type="coachCar"' },
      {
        key: 'embassyCar',
        plateNo: '224578使',
        type: 'embassyCar',
        name: '使馆汽车号牌',
        subLabel: 'type="embassyCar"'
      },
      {
        key: 'consulateCar',
        plateNo: '沪22478领',
        type: 'consulateCar',
        name: '领馆汽车号牌',
        subLabel: 'type="consulateCar"'
      },
      {
        key: 'hk',
        plateNo: '粤ZF023港',
        type: 'hkMacauCar',
        name: '港澳入出境车号牌',
        subLabel: 'type="hkMacauCar"'
      },
      {
        key: 'police-f',
        plateNo: '京A0006警',
        type: 'policeCar',
        side: 'front',
        name: '警用汽车号牌（前）',
        subLabel: 'type="policeCar" side="front"'
      },
      {
        key: 'police-r',
        plateNo: '京A0006警',
        type: 'policeCar',
        side: 'rear',
        name: '警用汽车号牌（后）',
        subLabel: 'type="policeCar" side="rear"'
      },
      {
        key: 'smallNev',
        plateNo: '京AD12345',
        type: 'smallNewEnergy',
        name: '小型新能源汽车号牌',
        subLabel: 'type="smallNewEnergy"'
      },
      {
        key: 'smallNev-p',
        plateNo: '京AP12345',
        type: 'smallNewEnergy',
        name: '小型新能源汽车号牌（纯电 P）',
        subLabel: 'type="smallNewEnergy"'
      },
      {
        key: 'smallNev-l',
        plateNo: '冀XL12345',
        type: 'smallNewEnergy',
        name: '小型新能源汽车号牌（雄安 X / 非纯电 L）',
        subLabel: 'type="smallNewEnergy"'
      },
      {
        key: 'largeNev-f',
        plateNo: '京A12345D',
        type: 'largeNewEnergy',
        side: 'front',
        name: '大型新能源汽车号牌（前）',
        subLabel: 'type="largeNewEnergy" side="front"'
      },
      {
        key: 'largeNev-r',
        plateNo: '京A12345D',
        type: 'largeNewEnergy',
        side: 'rear',
        name: '大型新能源汽车号牌（后）',
        subLabel: 'type="largeNewEnergy" side="rear"'
      },
      {
        key: 't-unknown',
        plateNo: '京AF0236',
        type: 'unknown',
        name: '未知号牌',
        subLabel: 'type="unknown"'
      }
    ]
  },
  {
    key: 'moto',
    tab: '摩托 · 低速 · 拖拉机',
    title: '摩托车、低速车与拖拉机号牌',
    desc: '拖拉机号牌参照 NY 345.1',
    items: [
      {
        key: 'motorcycle',
        plateNo: '京AA0062',
        type: 'motorcycle',
        name: '普通摩托车号牌',
        subLabel: 'type="motorcycle"'
      },
      {
        key: 'lightMoto',
        plateNo: '京AA0062',
        type: 'lightMotorcycle',
        name: '轻便摩托车号牌',
        subLabel: 'type="lightMotorcycle"'
      },
      {
        key: 'embassyMoto',
        plateNo: '224578使',
        type: 'embassyMotorcycle',
        name: '使馆摩托车号牌',
        subLabel: 'type="embassyMotorcycle"'
      },
      {
        key: 'consulateMoto',
        plateNo: '沪领22478',
        type: 'consulateMotorcycle',
        name: '领馆摩托车号牌',
        subLabel: 'type="consulateMotorcycle"'
      },
      {
        key: 'coachMoto',
        plateNo: '津AA006学',
        type: 'coachMotorcycle',
        name: '教练摩托车号牌',
        subLabel: 'type="coachMotorcycle"'
      },
      {
        key: 'policeMoto',
        plateNo: '京A0006警',
        type: 'policeMotorcycle',
        name: '警用摩托车号牌',
        subLabel: 'type="policeMotorcycle"'
      },
      { key: 'lowSpeed', plateNo: '京M00000', type: 'lowSpeed', name: '低速车号牌', subLabel: 'type="lowSpeed"' },
      { key: 'tractor', plateNo: '京0423456', type: 'tractor', name: '拖拉机号牌', subLabel: 'type="tractor"' },
      {
        key: 'coachTractor',
        plateNo: '豫042345学',
        type: 'coachTractor',
        name: '教练拖拉机号牌',
        subLabel: 'type="coachTractor"'
      },
      {
        key: 'tempTractor',
        plateNo: '冀035775临',
        type: 'tempTractor',
        name: '临时行驶拖拉机号牌',
        subLabel: 'type="tempTractor"'
      }
    ]
  },
  {
    key: 'paper',
    tab: '临时与临时入境',
    title: '纸质临时行驶车号牌与临时入境号牌',
    desc: '依据第 1 号修改单，仅展示填入内容后的完整样式',
    items: [
      {
        key: 't-ordinary-f',
        plateNo: '京A00001',
        type: 'tempOrdinaryPassenger',
        validUntil: '2026-12-31',
        name: '普通机动车临时行驶车号牌',
        subLabel: 'type="tempOrdinaryPassenger"'
      },
      {
        key: 't-test',
        plateNo: '京A0000试',
        type: 'tempTestPassenger',
        validUntil: '2026-12-31',
        regionText: '北京市',
        name: '试验用机动车临时行驶车号牌',
        subLabel: 'type="tempTestPassenger"'
      },
      {
        key: 't-over',
        plateNo: '京A0000超',
        type: 'tempOversized',
        validUntil: '2026-12-31',
        regionText: '北京市',
        name: '特型机动车临时行驶车号牌',
        subLabel: 'type="tempOversized"'
      },
      {
        key: 'e-local-car',
        plateNo: '桂A35345',
        type: 'tempEntryLocalCar',
        validUntil: '2026年12月31日',
        regionText: '广西凭祥市',
        name: '临时入境汽车号牌（区域内）',
        subLabel: 'type="tempEntryLocalCar"'
      },
      {
        key: 'e-cross-car',
        plateNo: '京A00001',
        type: 'tempEntryCrossCar',
        validUntil: '2026-12-31',
        fromText: '凭祥',
        viaText: '南宁',
        toText: '广州',
        name: '临时入境汽车号牌（跨区域）',
        subLabel: 'type="tempEntryCrossCar"'
      },
      {
        key: 'e-local-moto',
        plateNo: '桂A35345',
        type: 'tempEntryLocalMotorcycle',
        validUntil: '2026-12-31',
        regionText: '凭祥市',
        name: '临时入境摩托车号牌（区域内）',
        subLabel: 'type="tempEntryLocalMotorcycle"'
      },
      {
        key: 'e-cross-moto',
        plateNo: '京A00001',
        type: 'tempEntryCrossMotorcycle',
        validUntil: '2026-12-31',
        fromText: '凭祥',
        viaText: '南宁',
        toText: '广州',
        name: '临时入境摩托车号牌（跨区域）',
        subLabel: 'type="tempEntryCrossMotorcycle"'
      }
    ]
  }
];

const COLOR_SAMPLES: Sample[] = [
  {
    key: 'c-blue',
    plateNo: '京AF0236',
    color: 'blue',
    swatch: '#16429e',
    name: '蓝色 · 小型汽车号牌',
    subLabel: 'color="blue" → smallCar'
  },
  {
    key: 'c-yellow',
    plateNo: '京AF0236',
    color: 'yellow',
    swatch: '#f7c600',
    name: '黄色 · 大型汽车号牌',
    subLabel: 'color="yellow" → largeCar'
  },
  {
    key: 'c-white',
    plateNo: '京A0006警',
    color: 'white',
    swatch: '#fafafa',
    name: '白色 · 警用汽车号牌',
    subLabel: 'color="white" → policeCar'
  },
  {
    key: 'c-green',
    plateNo: '京0423456',
    color: 'green',
    swatch: '#0f7d46',
    name: '绿色 · 拖拉机号牌',
    subLabel: 'color="green" → tractor'
  },
  {
    key: 'c-yellow-green',
    plateNo: '京A12345D',
    color: 'yellowGreen',
    swatch: 'linear-gradient(90deg, #eca748 35%, #7bc685 35%)',
    name: '黄绿 · 大型新能源汽车号牌',
    subLabel: 'color="yellowGreen" → largeNewEnergy'
  },
  {
    key: 'c-gradient-green',
    plateNo: '京AD12345',
    color: 'gradientGreen',
    swatch: 'linear-gradient(180deg, #ffffff 0%, #7ec686 100%)',
    name: '渐变绿 · 小型新能源汽车号牌',
    subLabel: 'color="gradientGreen" → smallNewEnergy'
  },
  {
    key: 'c-bk-e',
    plateNo: '224578使',
    color: 'black',
    swatch: '#141414',
    name: '黑色 · 使馆汽车号牌',
    subLabel: 'color="black" → embassyCar'
  },
  {
    key: 'c-bk-c',
    plateNo: '沪22478领',
    color: 'black',
    swatch: '#141414',
    name: '黑色 · 领馆汽车号牌',
    subLabel: 'color="black" → consulateCar'
  },
  {
    key: 'c-bk-m',
    plateNo: '沪领22478',
    color: 'black',
    swatch: '#141414',
    name: '黑色 · 领馆摩托车号牌',
    subLabel: 'color="black" → consulateMotorcycle'
  },
  {
    key: 'c-bk-h',
    plateNo: '粤ZF023港',
    color: 'black',
    swatch: '#141414',
    name: '黑色 · 港澳入出境车号牌',
    subLabel: 'color="black" → hkMacauCar'
  },
  {
    key: 'c-uk',
    plateNo: '京AF0236',
    color: 'unknown',
    swatch: '#cbd5e1',
    name: '未知颜色 · 未知号牌',
    subLabel: 'color="unknown" → unknown'
  }
];

const PM_COMMANDS: Record<string, string> = {
  npm: 'npm i china-license-plate',
  pnpm: 'pnpm add china-license-plate',
  yarn: 'yarn add china-license-plate'
};

const copyText = async (text: string, button: HTMLButtonElement): Promise<void> => {
  const origin = button.textContent || '';
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = '已复制';
  } catch {
    button.textContent = '复制失败';
  }
  window.setTimeout(() => {
    button.textContent = origin;
  }, 1200);
};

// Install switcher
const installCmdEl = document.getElementById('install-cmd') as HTMLElement;
const copyInstallBtn = document.getElementById('copy-install') as HTMLButtonElement;
const pmTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.pm-tab'));

for (const tab of pmTabs) {
  tab.addEventListener('click', () => {
    const pm = tab.dataset.pm || 'npm';
    for (const item of pmTabs) {
      item.classList.toggle('is-active', item === tab);
    }
    installCmdEl.textContent = PM_COMMANDS[pm] || PM_COMMANDS.npm;
  });
}
copyInstallBtn.addEventListener('click', () => {
  void copyText(installCmdEl.textContent || '', copyInstallBtn);
});

// Playground elements
const pgPlateNo = document.getElementById('pg-plate-no') as HTMLInputElement;
const pgType = document.getElementById('pg-type') as HTMLSelectElement;
const pgSide = document.getElementById('pg-side') as HTMLSelectElement;
const pgSize = document.getElementById('pg-size') as HTMLInputElement;
const pgGlyphMode = document.getElementById('pg-glyph-mode') as HTMLSelectElement;
const pgMountMain = document.getElementById('pg-mount-main') as HTMLElement;
const pgMountCompare = document.getElementById('pg-mount-compare') as HTMLElement;
const pgCompareWrap = document.getElementById('pg-compare-wrap') as HTMLElement;
const pgCompareToggle = document.getElementById('pg-compare-toggle') as HTMLInputElement;
const pgModeLabel = document.getElementById('pg-mode-label') as HTMLElement;
const pgValid = document.getElementById('pg-valid') as HTMLInputElement;
const pgRegion = document.getElementById('pg-region') as HTMLInputElement;
const pgFrom = document.getElementById('pg-from') as HTMLInputElement;
const pgVia = document.getElementById('pg-via') as HTMLInputElement;
const pgTo = document.getElementById('pg-to') as HTMLInputElement;
const fieldValid = document.getElementById('field-valid') as HTMLElement;
const fieldRegion = document.getElementById('field-region') as HTMLElement;
const fieldFrom = document.getElementById('field-from') as HTMLElement;
const fieldVia = document.getElementById('field-via') as HTMLElement;
const fieldTo = document.getElementById('field-to') as HTMLElement;
const pgStageMeta = document.getElementById('pg-stage-meta') as HTMLElement;
const pgCode = document.getElementById('pg-code') as HTMLElement;
const copyCodeBtn = document.getElementById('copy-code') as HTMLButtonElement;
const codeTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.code-tab'));

for (const item of ALL_TYPES) {
  const option = document.createElement('option');
  option.value = item.value;
  option.textContent = `${item.name} (${item.value})`;
  if (item.value === 'smallNewEnergy') {
    option.selected = true;
  }
  pgType.appendChild(option);
}

let currentCodeMode: CodeMode = 'mount';

const buildPlaygroundOptions = (): ChinaLicensePlateOptions => {
  const type = pgType.value as ChinaLicensePlateType;
  const side = pgSide.value as ChinaLicensePlateSide;
  const glyphMode = (pgGlyphMode.value as ChinaLicensePlateGlyphMode) || 'vector';
  const parsedSize = Number(pgSize.value);
  const opts: ChinaLicensePlateOptions = {
    plateNo: pgPlateNo.value,
    type,
    side
  };
  if (glyphMode === 'text') {
    opts.glyphMode = 'text';
  }
  if (Number.isFinite(parsedSize) && parsedSize >= 60) {
    opts.size = Math.min(600, parsedSize);
  }
  const showValid = type.startsWith('temp') && type !== 'tempTractor';
  const showRegion =
    type === 'tempTestPassenger' ||
    type === 'tempTestOther' ||
    type === 'tempOversized' ||
    type === 'tempEntryLocalCar' ||
    type === 'tempEntryLocalMotorcycle';
  const showCross = type === 'tempEntryCrossCar' || type === 'tempEntryCrossMotorcycle';

  fieldValid.classList.toggle('is-hidden', !showValid);
  fieldRegion.classList.toggle('is-hidden', !showRegion);
  fieldFrom.classList.toggle('is-hidden', !showCross);
  fieldVia.classList.toggle('is-hidden', !showCross);
  fieldTo.classList.toggle('is-hidden', !showCross);

  if (showValid && pgValid.value.trim()) {
    opts.validUntil = pgValid.value.trim();
  }
  if (showRegion && pgRegion.value.trim()) {
    opts.regionText = pgRegion.value.trim();
  }
  if (showCross) {
    if (pgFrom.value.trim()) {
      opts.fromText = pgFrom.value.trim();
    }
    if (pgVia.value.trim()) {
      opts.viaText = pgVia.value.trim();
    }
    if (pgTo.value.trim()) {
      opts.toText = pgTo.value.trim();
    }
  }
  return opts;
};

const formatCodeSnippet = (opts: ChinaLicensePlateOptions): string => {
  const json = JSON.stringify(opts, null, 2);
  if (currentCodeMode === 'html') {
    return ["import { renderLicensePlate } from 'china-license-plate';", '', `const html = renderLicensePlate(${json});`].join(
      '\n'
    );
  }
  if (currentCodeMode === 'svg') {
    return [
      "import { renderLicensePlateSvg } from 'china-license-plate';",
      '',
      `const svg = renderLicensePlateSvg(${json});`
    ].join('\n');
  }
  return [
    "import { mountLicensePlate } from 'china-license-plate';",
    '',
    `mountLicensePlate(document.getElementById('app')!, ${json});`
  ].join('\n');
};

const pgHandle = mountLicensePlate(pgMountMain, buildPlaygroundOptions());
const pgCompareHandle = mountLicensePlate(pgMountCompare, { ...buildPlaygroundOptions(), glyphMode: 'text' });

const getTypeName = (type?: ChinaLicensePlateType): string => {
  const found = ALL_TYPES.find((item) => {
    return item.value === type;
  });
  return found ? found.name : '未知号牌';
};

const updatePlayground = (): void => {
  const opts = buildPlaygroundOptions();
  const mode: ChinaLicensePlateGlyphMode = opts.glyphMode === 'text' ? 'text' : 'vector';
  pgHandle.update(opts);
  pgCompareHandle.update({ ...opts, glyphMode: mode === 'vector' ? 'text' : 'vector' });
  pgModeLabel.textContent = mode === 'vector' ? '矢量字形 (vector)' : '回退字体 (text)';
  const compareBadge = pgCompareWrap.querySelector('.compare-badge');
  if (compareBadge) {
    compareBadge.textContent =
      mode === 'vector' ? '对照：系统回退字体 (text)' : '对照：矢量字形 (vector)';
  }
  pgCompareWrap.classList.toggle('is-hidden', !pgCompareToggle.checked);
  pgCode.textContent = formatCodeSnippet(opts);
  pgStageMeta.innerHTML = '';
  const nameSpan = document.createElement('span');
  nameSpan.textContent = getTypeName(opts.type);
  const sep = document.createTextNode(' · ');
  const codeEl = document.createElement('code');
  codeEl.textContent = `type="${opts.type}" · side="${opts.side}" · glyphMode="${mode}"`;
  pgStageMeta.appendChild(nameSpan);
  pgStageMeta.appendChild(sep);
  pgStageMeta.appendChild(codeEl);
};

const presetButtons: HTMLButtonElement[] = [];

const loadSampleIntoPlayground = (sample: Sample, scrollToPlayground = false): void => {
  if (!sample.type) {
    return;
  }
  pgPlateNo.value = sample.plateNo;
  pgType.value = sample.type;
  pgSide.value = sample.side || 'front';
  if (sample.validUntil) {
    pgValid.value = sample.validUntil;
  }
  if (sample.regionText) {
    pgRegion.value = sample.regionText;
  }
  if (sample.fromText) {
    pgFrom.value = sample.fromText;
  }
  if (sample.viaText) {
    pgVia.value = sample.viaText;
  }
  if (sample.toText) {
    pgTo.value = sample.toText;
  }
  for (const btn of presetButtons) {
    btn.classList.toggle('is-active', btn.dataset.key === sample.key);
  }
  updatePlayground();
  if (scrollToPlayground) {
    document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// Hero showcase
const heroShowcase = document.getElementById('hero-showcase') as HTMLElement;
const heroMounts: Array<{ sample: Sample; handle: MountedLicensePlate }> = [];
for (const sample of HERO_SAMPLES) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hero-plate-btn';
  btn.title = `${sample.name}（点击载入预览）`;
  const handle = mountLicensePlate(btn, {
    plateNo: sample.plateNo,
    type: sample.type,
    side: sample.side,
    size: 196,
    validUntil: sample.validUntil
  });
  heroMounts.push({ sample, handle });
  btn.addEventListener('click', () => {
    loadSampleIntoPlayground(sample, true);
  });
  heroShowcase.appendChild(btn);
}

// Presets
const presetRow = document.getElementById('preset-row') as HTMLElement;
for (const preset of PRESETS) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'preset-btn';
  btn.dataset.key = preset.sample.key;
  btn.textContent = preset.label;
  if (preset.sample.key === 'p-nev') {
    btn.classList.add('is-active');
  }
  btn.addEventListener('click', () => {
    loadSampleIntoPlayground(preset.sample);
  });
  presetButtons.push(btn);
  presetRow.appendChild(btn);
}

for (const el of [pgPlateNo, pgType, pgSide, pgSize, pgGlyphMode, pgCompareToggle, pgValid, pgRegion, pgFrom, pgVia, pgTo]) {
  el.addEventListener('input', () => {
    for (const btn of presetButtons) {
      btn.classList.remove('is-active');
    }
    updatePlayground();
  });
  el.addEventListener('change', updatePlayground);
}

for (const tab of codeTabs) {
  tab.addEventListener('click', () => {
    currentCodeMode = (tab.dataset.mode as CodeMode) || 'mount';
    for (const item of codeTabs) {
      item.classList.toggle('is-active', item === tab);
    }
    updatePlayground();
  });
}

copyCodeBtn.addEventListener('click', () => {
  void copyText(pgCode.textContent || '', copyCodeBtn);
});

const copyUsageBtn = document.getElementById('copy-usage') as HTMLButtonElement;
const usageCode = document.getElementById('usage-code') as HTMLElement;
copyUsageBtn.addEventListener('click', () => {
  void copyText(usageCode.textContent || '', copyUsageBtn);
});

updatePlayground();

// Gallery + Filter tabs
const widthSlider = document.getElementById('plate-width') as HTMLInputElement;
const widthValue = document.getElementById('plate-width-value') as HTMLElement;
const filterBar = document.getElementById('filter-bar') as HTMLElement;
const galleryRoot = document.getElementById('gallery-root') as HTMLElement;
const colorGrid = document.getElementById('color-grid') as HTMLElement;

let currentWidth = Number(widthSlider.value);
let currentGlyphMode: ChinaLicensePlateGlyphMode = 'vector';
let activeFilter = 'all';
const allGalleryMounts: Array<{ sample: Sample; handle: MountedLicensePlate }> = [];
const sectionEls = new Map<string, HTMLElement>();
const glyphButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.glyph-btn'));

const syncAllMounts = (): void => {
  for (const entry of heroMounts) {
    entry.handle.update({
      plateNo: entry.sample.plateNo,
      type: entry.sample.type,
      side: entry.sample.side,
      size: 196,
      validUntil: entry.sample.validUntil,
      glyphMode: currentGlyphMode
    });
  }
  for (const entry of allGalleryMounts) {
    entry.handle.update({
      plateNo: entry.sample.plateNo,
      type: entry.sample.type,
      color: entry.sample.color,
      side: entry.sample.side,
      size: currentWidth,
      validUntil: entry.sample.validUntil,
      regionText: entry.sample.regionText,
      fromText: entry.sample.fromText,
      viaText: entry.sample.viaText,
      toText: entry.sample.toText,
      glyphMode: currentGlyphMode
    });
  }
};

for (const btn of glyphButtons) {
  btn.addEventListener('click', () => {
    currentGlyphMode = (btn.dataset.glyph as ChinaLicensePlateGlyphMode) || 'vector';
    for (const item of glyphButtons) {
      item.classList.toggle('is-active', item === btn);
    }
    pgGlyphMode.value = currentGlyphMode;
    updatePlayground();
    syncAllMounts();
  });
}

const createPlateTile = (sample: Sample): HTMLElement => {
  const tile = document.createElement('div');
  tile.className = 'plate-tile';
  if (sample.type) {
    tile.title = '点击载入到上方交互式预览';
    tile.addEventListener('click', () => {
      loadSampleIntoPlayground(sample, true);
    });
  }

  const stage = document.createElement('div');
  stage.className = 'stage';
  const handle = mountLicensePlate(stage, {
    plateNo: sample.plateNo,
    type: sample.type,
    color: sample.color,
    side: sample.side,
    size: currentWidth,
    validUntil: sample.validUntil,
    regionText: sample.regionText,
    fromText: sample.fromText,
    viaText: sample.viaText,
    toText: sample.toText
  });
  allGalleryMounts.push({ sample, handle });

  const meta = document.createElement('div');
  meta.className = 'tile-meta';

  const nameRow = document.createElement('div');
  nameRow.className = 'tile-name-row';

  if (sample.swatch) {
    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    swatch.style.background = sample.swatch;
    nameRow.appendChild(swatch);
  }

  const name = document.createElement('div');
  name.className = 'tile-name';
  name.textContent = sample.name;
  name.title = sample.name;
  nameRow.appendChild(name);

  const sub = document.createElement('div');
  sub.className = 'tile-sub';
  sub.textContent = sample.subLabel;
  sub.title = sample.subLabel;

  meta.appendChild(nameRow);
  meta.appendChild(sub);
  tile.appendChild(stage);
  tile.appendChild(meta);
  return tile;
};

const totalTypeCount = GALLERY_GROUPS.reduce((sum, group) => {
  return sum + group.items.length;
}, 0);

const filters = [
  { key: 'all', label: '全部', count: totalTypeCount },
  ...GALLERY_GROUPS.map((group) => {
    return { key: group.key, label: group.tab, count: group.items.length };
  })
];

const filterButtons: HTMLButtonElement[] = [];
const applyFilter = (key: string): void => {
  activeFilter = key;
  for (const btn of filterButtons) {
    btn.classList.toggle('is-active', btn.dataset.key === activeFilter);
  }
  for (const [groupKey, el] of sectionEls.entries()) {
    el.style.display = activeFilter === 'all' || activeFilter === groupKey ? '' : 'none';
  }
};

for (const f of filters) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'filter-tab';
  btn.dataset.key = f.key;
  btn.innerHTML = `${f.label}<span class="filter-count">${f.count}</span>`;
  btn.addEventListener('click', () => {
    applyFilter(f.key);
  });
  filterButtons.push(btn);
  filterBar.appendChild(btn);
}

const getStageHeight = (width: number): string => {
  // 最高宽高比来自临时入境摩托车 (88×60 ≈ 0.682)，统一按最大高度 + 上下留白锁定容器尺寸
  return `${Math.max(108, Math.ceil(width * (60 / 88)) + 36)}px`;
};

const applyGridMetrics = (width: number): void => {
  const minW = `${Math.max(132, width + 56)}px`;
  const stageH = getStageHeight(width);
  galleryRoot.style.setProperty('--card-min-width', minW);
  galleryRoot.style.setProperty('--stage-height', stageH);
  colorGrid.style.setProperty('--card-min-width', minW);
  colorGrid.style.setProperty('--stage-height', stageH);
};

applyGridMetrics(currentWidth);

for (const group of GALLERY_GROUPS) {
  const section = document.createElement('section');
  section.className = 'gallery-section';

  const head = document.createElement('div');
  head.className = 'gallery-section-head';

  const title = document.createElement('h3');
  title.textContent = group.title;
  const desc = document.createElement('span');
  desc.textContent = group.desc;

  head.appendChild(title);
  head.appendChild(desc);

  const grid = document.createElement('div');
  grid.className = 'plate-grid';
  for (const sample of group.items) {
    grid.appendChild(createPlateTile(sample));
  }

  section.appendChild(head);
  section.appendChild(grid);
  galleryRoot.appendChild(section);
  sectionEls.set(group.key, section);
}

for (const sample of COLOR_SAMPLES) {
  colorGrid.appendChild(createPlateTile(sample));
}

applyFilter('all');

widthSlider.addEventListener('input', () => {
  currentWidth = Number(widthSlider.value);
  widthValue.textContent = `${currentWidth}px`;
  applyGridMetrics(currentWidth);
  syncAllMounts();
});
