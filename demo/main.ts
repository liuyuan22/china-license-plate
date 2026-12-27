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
  type?: ChinaLicensePlateType;
  color?: ChinaLicensePlateColor;
  side?: ChinaLicensePlateSide;
  validUntil?: string;
  regionText?: string;
  fromText?: string;
  viaText?: string;
  toText?: string;
  label: string;
}

const ALL_TYPES: Array<{ value: ChinaLicensePlateType; label: string }> = [
  { value: 'smallCar', label: 'smallCar（小型汽车）' },
  { value: 'largeCar', label: 'largeCar（大型汽车）' },
  { value: 'trailer', label: 'trailer（挂车）' },
  { value: 'smallNewEnergy', label: 'smallNewEnergy（小型新能源）' },
  { value: 'largeNewEnergy', label: 'largeNewEnergy（大型新能源）' },
  { value: 'coachCar', label: 'coachCar（教练汽车）' },
  { value: 'policeCar', label: 'policeCar（警用汽车）' },
  { value: 'embassyCar', label: 'embassyCar（使馆汽车）' },
  { value: 'consulateCar', label: 'consulateCar（领馆汽车）' },
  { value: 'hkMacauCar', label: 'hkMacauCar（港澳入出境）' },
  { value: 'motorcycle', label: 'motorcycle（普通摩托车）' },
  { value: 'lightMotorcycle', label: 'lightMotorcycle（轻便摩托车）' },
  { value: 'embassyMotorcycle', label: 'embassyMotorcycle（使馆摩托车）' },
  { value: 'consulateMotorcycle', label: 'consulateMotorcycle（领馆摩托车）' },
  { value: 'coachMotorcycle', label: 'coachMotorcycle（教练摩托车）' },
  { value: 'policeMotorcycle', label: 'policeMotorcycle（警用摩托车）' },
  { value: 'lowSpeed', label: 'lowSpeed（低速车）' },
  { value: 'tractor', label: 'tractor（拖拉机）' },
  { value: 'coachTractor', label: 'coachTractor（教练拖拉机）' },
  { value: 'tempTractor', label: 'tempTractor（临时拖拉机）' },
  { value: 'tempOrdinaryPassenger', label: 'tempOrdinaryPassenger（普通临牌-载客）' },
  { value: 'tempOrdinaryOther', label: 'tempOrdinaryOther（普通临牌-非载客）' },
  { value: 'tempTestPassenger', label: 'tempTestPassenger（试验临牌-载客）' },
  { value: 'tempTestOther', label: 'tempTestOther（试验临牌-非载客）' },
  { value: 'tempOversized', label: 'tempOversized（特型临牌）' },
  { value: 'tempEntryLocalCar', label: 'tempEntryLocalCar（临时入境汽车-区域内）' },
  { value: 'tempEntryCrossCar', label: 'tempEntryCrossCar（临时入境汽车-跨区域）' },
  { value: 'tempEntryLocalMotorcycle', label: 'tempEntryLocalMotorcycle（临时入境摩托-区域内）' },
  { value: 'tempEntryCrossMotorcycle', label: 'tempEntryCrossMotorcycle（临时入境摩托-跨区域）' },
  { value: 'unknown', label: 'unknown（未知）' }
];

const PLATE_GROUPS: Array<{ key: string; title: string; items: Sample[] }> = [
  {
    key: 'car',
    title: '汽车金属号牌 & 新能源',
    items: [
      { key: 'smallCar', plateNo: '京AF0236', type: 'smallCar', label: 'smallCar' },
      { key: 'largeCar-f', plateNo: '京AF0236', type: 'largeCar', side: 'front', label: 'largeCar front' },
      { key: 'largeCar-r', plateNo: '京AF0236', type: 'largeCar', side: 'rear', label: 'largeCar rear' },
      { key: 'trailer', plateNo: '京AF023挂', type: 'trailer', label: 'trailer' },
      { key: 'coachCar', plateNo: '京AF023学', type: 'coachCar', label: 'coachCar' },
      { key: 'embassyCar', plateNo: '224578使', type: 'embassyCar', label: 'embassyCar' },
      { key: 'consulateCar', plateNo: '沪22478领', type: 'consulateCar', label: 'consulateCar' },
      { key: 'hk', plateNo: '粤ZF023港', type: 'hkMacauCar', label: 'hkMacauCar (港)' },
      { key: 'police-f', plateNo: '京A0006警', type: 'policeCar', side: 'front', label: 'policeCar front (dot)' },
      { key: 'police-r', plateNo: '京A0006警', type: 'policeCar', side: 'rear', label: 'policeCar rear (dash)' },
      { key: 'smallNev', plateNo: '京AD12345', type: 'smallNewEnergy', label: 'smallNewEnergy' },
      { key: 'smallNev-p', plateNo: '京AP12345', type: 'smallNewEnergy', label: 'smallNewEnergy (EV: P)' },
      {
        key: 'smallNev-l',
        plateNo: '冀XL12345',
        type: 'smallNewEnergy',
        label: 'smallNewEnergy (雄安 X / 非纯电 L)'
      },
      {
        key: 'largeNev-f',
        plateNo: '京A12345D',
        type: 'largeNewEnergy',
        side: 'front',
        label: 'largeNewEnergy front'
      },
      { key: 'largeNev-r', plateNo: '京A12345D', type: 'largeNewEnergy', side: 'rear', label: 'largeNewEnergy rear' }
    ]
  },
  {
    key: 'moto',
    title: '摩托车 / 低速车 / 拖拉机',
    items: [
      { key: 'motorcycle', plateNo: '京AA0062', type: 'motorcycle', label: 'motorcycle' },
      { key: 'lightMoto', plateNo: '京AA0062', type: 'lightMotorcycle', label: 'lightMotorcycle' },
      { key: 'embassyMoto', plateNo: '224578使', type: 'embassyMotorcycle', label: 'embassyMotorcycle' },
      { key: 'consulateMoto', plateNo: '沪领22478', type: 'consulateMotorcycle', label: 'consulateMotorcycle' },
      { key: 'coachMoto', plateNo: '津AA006学', type: 'coachMotorcycle', label: 'coachMotorcycle' },
      { key: 'policeMoto', plateNo: '京A0006警', type: 'policeMotorcycle', label: 'policeMotorcycle' },
      { key: 'lowSpeed', plateNo: '京M00000', type: 'lowSpeed', label: 'lowSpeed' },
      { key: 'tractor', plateNo: '京0423456', type: 'tractor', label: 'tractor' },
      { key: 'coachTractor', plateNo: '豫042345学', type: 'coachTractor', label: 'coachTractor' },
      { key: 'tempTractor', plateNo: '冀035775临', type: 'tempTractor', label: 'tempTractor' }
    ]
  },
  {
    key: 'paper',
    title: '纸质临时与临时入境号牌',
    items: [
      { key: 't-ordinary', plateNo: '京A00001', type: 'tempOrdinaryPassenger', label: 'tempOrdinary (blank)' },
      {
        key: 't-ordinary-f',
        plateNo: '京A00001',
        type: 'tempOrdinaryPassenger',
        validUntil: '2026-12-31',
        label: 'tempOrdinary (filled)'
      },
      {
        key: 't-test',
        plateNo: '京A0000试',
        type: 'tempTestPassenger',
        validUntil: '2026-12-31',
        regionText: '北京市',
        label: 'tempTest'
      },
      {
        key: 't-over',
        plateNo: '京A0000超',
        type: 'tempOversized',
        validUntil: '2026-12-31',
        regionText: '北京市',
        label: 'tempOversized'
      },
      {
        key: 'e-local-car',
        plateNo: '桂A35345',
        type: 'tempEntryLocalCar',
        validUntil: '2026年12月31日',
        regionText: '广西凭祥市',
        label: 'tempEntryLocalCar (filled)'
      },
      {
        key: 'e-cross-car',
        plateNo: '京A00001',
        type: 'tempEntryCrossCar',
        validUntil: '2026-12-31',
        fromText: '凭祥',
        viaText: '南宁',
        toText: '广州',
        label: 'tempEntryCrossCar (filled)'
      },
      { key: 'e-local-moto', plateNo: '桂A35345', type: 'tempEntryLocalMotorcycle', label: 'tempEntryLocalMoto' },
      { key: 'e-cross-moto', plateNo: '京A00001', type: 'tempEntryCrossMotorcycle', label: 'tempEntryCrossMoto' }
    ]
  },
  {
    key: 'color',
    title: '仅传 color（含黑色自动推断）',
    items: [
      { key: 'c-blue', plateNo: '京AF0236', color: 'blue', label: 'blue' },
      { key: 'c-bk-e', plateNo: '224578使', color: 'black', label: 'black -> embassyCar' },
      { key: 'c-bk-c', plateNo: '沪22478领', color: 'black', label: 'black -> consulateCar' },
      { key: 'c-bk-m', plateNo: '沪领22478', color: 'black', label: 'black -> consulateMotorcycle' },
      { key: 'c-bk-h', plateNo: '粤ZF023港', color: 'black', label: 'black -> hkMacauCar' },
      { key: 'c-uk', plateNo: '京AF0236', color: 'unknown', label: 'unknown' }
    ]
  }
];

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

// 顶栏复制安装命令
const copyInstallBtn = document.getElementById('copy-install') as HTMLButtonElement;
const installCmdEl = document.getElementById('install-cmd') as HTMLElement;
copyInstallBtn.addEventListener('click', () => {
  void copyText(installCmdEl.textContent || '', copyInstallBtn);
});

// 宽度滑块
const widthSlider = document.getElementById('plate-width') as HTMLInputElement;
const widthValue = document.getElementById('plate-width-value') as HTMLElement;
const galleryRoot = document.getElementById('gallery') as HTMLElement;

let currentWidth = Number(widthSlider.value);
const galleryMounts: Array<{ sample: Sample; handle: MountedLicensePlate }> = [];

const renderGallery = (): void => {
  galleryRoot.style.setProperty('--card-min-width', `${Math.max(110, currentWidth + 50)}px`);
  for (const group of PLATE_GROUPS) {
    const section = document.createElement('section');
    section.className = 'section';

    const title = document.createElement('h2');
    title.textContent = group.title;
    section.appendChild(title);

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

      const label = document.createElement('div');
      label.className = 'card-label';
      label.textContent = sample.label;

      card.appendChild(stage);
      card.appendChild(label);
      grid.appendChild(card);
    }

    section.appendChild(grid);
    galleryRoot.appendChild(section);
  }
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
  const lines = ["import { mountLicensePlate } from 'china-license-plate';", ''];
  lines.push("mountLicensePlate(document.getElementById('app')!, " + JSON.stringify(opts, null, 2) + ');');
  return lines.join('\n');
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
  galleryRoot.style.setProperty('--card-min-width', `${Math.max(110, currentWidth + 50)}px`);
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
