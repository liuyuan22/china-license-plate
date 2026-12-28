import {
  mountLicensePlate,
  type ChinaLicensePlateColor,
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

const ALL_TYPES: Array<{ value: ChinaLicensePlateType; label: string }> = [
  { value: 'smallCar', label: '小型汽车号牌 (smallCar)' },
  { value: 'largeCar', label: '大型汽车号牌 (largeCar)' },
  { value: 'trailer', label: '挂车号牌 (trailer)' },
  { value: 'smallNewEnergy', label: '小型新能源汽车号牌 (smallNewEnergy)' },
  { value: 'largeNewEnergy', label: '大型新能源汽车号牌 (largeNewEnergy)' },
  { value: 'coachCar', label: '教练汽车号牌 (coachCar)' },
  { value: 'policeCar', label: '警用汽车号牌 (policeCar)' },
  { value: 'embassyCar', label: '使馆汽车号牌 (embassyCar)' },
  { value: 'consulateCar', label: '领馆汽车号牌 (consulateCar)' },
  { value: 'hkMacauCar', label: '港澳入出境车号牌 (hkMacauCar)' },
  { value: 'motorcycle', label: '普通摩托车号牌 (motorcycle)' },
  { value: 'lightMotorcycle', label: '轻便摩托车号牌 (lightMotorcycle)' },
  { value: 'embassyMotorcycle', label: '使馆摩托车号牌 (embassyMotorcycle)' },
  { value: 'consulateMotorcycle', label: '领馆摩托车号牌 (consulateMotorcycle)' },
  { value: 'coachMotorcycle', label: '教练摩托车号牌 (coachMotorcycle)' },
  { value: 'policeMotorcycle', label: '警用摩托车号牌 (policeMotorcycle)' },
  { value: 'lowSpeed', label: '低速车号牌 (lowSpeed)' },
  { value: 'tractor', label: '拖拉机号牌 (tractor)' },
  { value: 'coachTractor', label: '教练拖拉机号牌 (coachTractor)' },
  { value: 'tempTractor', label: '临时行驶拖拉机号牌 (tempTractor)' },
  { value: 'tempOrdinaryPassenger', label: '普通机动车临时行驶车号牌 - 载客 (tempOrdinaryPassenger)' },
  { value: 'tempOrdinaryOther', label: '普通机动车临时行驶车号牌 - 非载客 (tempOrdinaryOther)' },
  { value: 'tempTestPassenger', label: '试验用机动车临时行驶车号牌 - 载客 (tempTestPassenger)' },
  { value: 'tempTestOther', label: '试验用机动车临时行驶车号牌 - 非载客 (tempTestOther)' },
  { value: 'tempOversized', label: '特型机动车临时行驶车号牌 (tempOversized)' },
  { value: 'tempEntryLocalCar', label: '临时入境汽车号牌 - 区域内 (tempEntryLocalCar)' },
  { value: 'tempEntryCrossCar', label: '临时入境汽车号牌 - 跨区域 (tempEntryCrossCar)' },
  { value: 'tempEntryLocalMotorcycle', label: '临时入境摩托车号牌 - 区域内 (tempEntryLocalMotorcycle)' },
  { value: 'tempEntryCrossMotorcycle', label: '临时入境摩托车号牌 - 跨区域 (tempEntryCrossMotorcycle)' },
  { value: 'unknown', label: '未知号牌 (unknown)' }
];

const PLATE_GROUPS: Array<{ key: string; title: string; desc: string; items: Sample[] }> = [
  {
    key: 'car',
    title: '汽车金属号牌与新能源汽车号牌',
    desc: '按 GA 36—2018 表 1 及第 2 号修改单（含纯电 P / 非纯电 L 与雄安新区 X 示例）',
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
        name: '小型新能源汽车号牌（纯电新号段 P）',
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
  },
  {
    key: 'color',
    title: '按颜色推导（仅传 color）',
    desc: '覆盖 ChinaLicensePlateColor 全部 8 个枚举值，黑色会结合号码自动推断具体类型',
    items: [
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
    ]
  }
];

const PM_COMMANDS: Record<string, string> = {
  npm: 'npm install china-license-plate',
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

// 包管理器切换 & 复制安装命令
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

// 宽度滑块 & 画廊
const widthSlider = document.getElementById('plate-width') as HTMLInputElement;
const widthValue = document.getElementById('plate-width-value') as HTMLElement;
const galleryRoot = document.getElementById('gallery') as HTMLElement;
const plateCountEl = document.getElementById('plate-count') as HTMLElement;

let currentWidth = Number(widthSlider.value);
const galleryMounts: Array<{ sample: Sample; handle: MountedLicensePlate }> = [];

const renderGallery = (): void => {
  let total = 0;
  galleryRoot.style.setProperty('--card-min-width', `${Math.max(120, currentWidth + 56)}px`);

  for (const group of PLATE_GROUPS) {
    total += group.items.length;

    const section = document.createElement('section');
    section.className = 'section';

    const header = document.createElement('div');
    header.className = 'section-header';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'section-title-wrap';

    const title = document.createElement('h2');
    title.textContent = group.title;
    titleWrap.appendChild(title);

    const desc = document.createElement('span');
    desc.className = 'section-desc';
    desc.textContent = group.desc;
    titleWrap.appendChild(desc);

    const count = document.createElement('span');
    count.className = 'section-count';
    count.textContent = `${group.items.length} 项`;

    header.appendChild(titleWrap);
    header.appendChild(count);
    section.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'grid';

    for (const sample of group.items) {
      const card = document.createElement('div');
      card.className = 'card';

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
      galleryMounts.push({ sample, handle });

      const meta = document.createElement('div');
      meta.className = 'card-meta';

      const nameRow = document.createElement('div');
      nameRow.className = 'card-name-row';

      if (sample.swatch) {
        const swatch = document.createElement('span');
        swatch.className = 'swatch';
        swatch.style.background = sample.swatch;
        nameRow.appendChild(swatch);
      }

      const name = document.createElement('div');
      name.className = 'card-name';
      name.textContent = sample.name;
      name.title = sample.name;
      nameRow.appendChild(name);

      const sub = document.createElement('div');
      sub.className = 'card-sub';
      sub.textContent = sample.subLabel;
      sub.title = sample.subLabel;

      meta.appendChild(nameRow);
      meta.appendChild(sub);
      card.appendChild(stage);
      card.appendChild(meta);
      grid.appendChild(card);
    }

    section.appendChild(grid);
    galleryRoot.appendChild(section);
  }

  plateCountEl.textContent = `共 ${total} 个示例`;
};

renderGallery();

// Playground
const pgPlateNo = document.getElementById('pg-plate-no') as HTMLInputElement;
const pgType = document.getElementById('pg-type') as HTMLSelectElement;
const pgSide = document.getElementById('pg-side') as HTMLSelectElement;
const pgValid = document.getElementById('pg-valid') as HTMLInputElement;
const pgRegion = document.getElementById('pg-region') as HTMLInputElement;
const pgFrom = document.getElementById('pg-from') as HTMLInputElement;
const pgVia = document.getElementById('pg-via') as HTMLInputElement;
const pgTo = document.getElementById('pg-to') as HTMLInputElement;
const pgStage = document.getElementById('pg-stage') as HTMLElement;
const pgCode = document.getElementById('pg-code') as HTMLElement;
const copyCodeBtn = document.getElementById('copy-code') as HTMLButtonElement;

for (const item of ALL_TYPES) {
  const option = document.createElement('option');
  option.value = item.value;
  option.textContent = item.label;
  if (item.value === 'smallNewEnergy') {
    option.selected = true;
  }
  pgType.appendChild(option);
}

const buildPlaygroundOptions = (): ChinaLicensePlateOptions => {
  const type = pgType.value as ChinaLicensePlateType;
  const side = pgSide.value as ChinaLicensePlateSide;
  const opts: ChinaLicensePlateOptions = {
    plateNo: pgPlateNo.value,
    type,
    side,
    size: currentWidth
  };
  const showValid = type.startsWith('temp') && type !== 'tempTractor';
  const showRegion =
    type === 'tempTestPassenger' ||
    type === 'tempTestOther' ||
    type === 'tempOversized' ||
    type === 'tempEntryLocalCar' ||
    type === 'tempEntryLocalMotorcycle';
  const showCross = type === 'tempEntryCrossCar' || type === 'tempEntryCrossMotorcycle';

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
  return [
    "import { mountLicensePlate } from 'china-license-plate';",
    '',
    `mountLicensePlate(document.getElementById('app')!, ${JSON.stringify(opts, null, 2)});`
  ].join('\n');
};

const pgHandle = mountLicensePlate(pgStage, buildPlaygroundOptions());

const updatePlayground = (): void => {
  const opts = buildPlaygroundOptions();
  pgHandle.update(opts);
  pgCode.textContent = formatCodeSnippet(opts);
};

updatePlayground();

for (const el of [pgPlateNo, pgType, pgSide, pgValid, pgRegion, pgFrom, pgVia, pgTo]) {
  el.addEventListener('input', updatePlayground);
  el.addEventListener('change', updatePlayground);
}

copyCodeBtn.addEventListener('click', () => {
  void copyText(pgCode.textContent || '', copyCodeBtn);
});

widthSlider.addEventListener('input', () => {
  currentWidth = Number(widthSlider.value);
  widthValue.textContent = `${currentWidth}px`;
  galleryRoot.style.setProperty('--card-min-width', `${Math.max(120, currentWidth + 56)}px`);
  for (const entry of galleryMounts) {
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
      toText: entry.sample.toText
    });
  }
  updatePlayground();
});
