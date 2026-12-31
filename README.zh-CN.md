<p align="center">
  <img src="https://raw.githubusercontent.com/liuyuan22/china-license-plate/main/demo/public/logo.svg" width="96" height="96" alt="china-license-plate" />
</p>

<h1 align="center">china-license-plate</h1>

<p align="center">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

零运行时依赖的原生中国机动车号牌 SVG 渲染库，依据 **GA 36—2018《中华人民共和国机动车号牌》** 及其第 1、2 号修改单实现（拖拉机号牌参照 NY 345.1）。

- 在线演示：<https://liuyuan22.github.io/china-license-plate/>
- 内置金属、新能源、低速车及拖拉机号牌 SVG 矢量字形，跨平台展示一致
- 样式全部内联，安装后一行 `import` 即可使用，无需额外引入 CSS
- 支持 ESM、CJS 与完整 TypeScript 类型声明
- 零运行时依赖，纯原生实现，可用于任何前端项目

## 安装

```bash
npm install china-license-plate
# 或
pnpm add china-license-plate
# 或
yarn add china-license-plate
```

## 快速上手

### 1. 挂载到 DOM（推荐）

```ts
import { mountLicensePlate } from 'china-license-plate';

const plate = mountLicensePlate(document.getElementById('app')!, {
  plateNo: '京AD12345',
  type: 'smallNewEnergy',
  size: 200
});

// 动态更新
plate.update({
  plateNo: '京A12345D',
  type: 'largeNewEnergy',
  side: 'rear',
  size: 240
});

// 销毁卸载
plate.destroy();
```

### 2. 返回 HTML 字符串（带容器与完整内联样式）

```ts
import { renderLicensePlate } from 'china-license-plate';

const html = renderLicensePlate({
  plateNo: '京AF0236',
  color: 'blue',
  size: 160
});
```

### 3. 仅返回 `<svg>` 字符串

```ts
import { renderLicensePlateSvg } from 'china-license-plate';

const svg = renderLicensePlateSvg({
  plateNo: '京A0006警',
  type: 'policeCar',
  side: 'rear'
});
```

### 4. 纸质临时行驶车号牌与临时入境号牌

```ts
// 普通机动车临时行驶车号牌（第 1 号修改单：天蓝底纹，正面无“限定在…区域内行驶”）
renderLicensePlate({
  plateNo: '京A00001',
  type: 'tempOrdinaryPassenger',
  validUntil: '2026-12-31',
  size: 200
});

// 试验用 / 特型临时行驶车号牌（棕黄底纹，保留“限定在…区域内行驶”）
renderLicensePlate({
  plateNo: '京A0000试',
  type: 'tempTestPassenger',
  validUntil: '2026-12-31',
  regionText: '北京市',
  size: 200
});

// 跨区域临时入境汽车号牌（支持 fromText / viaText / toText）
renderLicensePlate({
  plateNo: '京A00001',
  type: 'tempEntryCrossCar',
  validUntil: '2026-12-31',
  fromText: '凭祥',
  viaText: '南宁',
  toText: '广州',
  size: 200
});
```

### 5. 自适应容器

不传 `size` 时，车牌会按标准比例等比填充父容器：

```html
<div id="box" style="width: 240px; height: 100px;"></div>
<script type="module">
  import { mountLicensePlate } from 'china-license-plate';
  mountLicensePlate(document.getElementById('box'), {
    plateNo: '京AD12345',
    type: 'smallNewEnergy'
  });
</script>
```

## API

### `mountLicensePlate(container, options)`

将车牌挂载到指定的 `HTMLElement` 中，返回控制句柄：

- `element`: 挂载的车牌根节点 `HTMLDivElement`
- `update(nextOptions)`: 原地更新车牌内容与样式
- `destroy()`: 从 DOM 中移除车牌节点

### `renderLicensePlate(options)`

返回包含外层 `<div>` 容器与完整内联样式的 HTML 字符串。

### `renderLicensePlateSvg(options)`

仅返回 `<svg>...</svg>` 字符串（含 `display:block;width:100%;height:100%` 内联样式）。

### `ChinaLicensePlateOptions`

| 参数 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `plateNo` | `string` | 必填 | 车牌号码（自动去除空格、圆点、连字符并转大写） |
| `type` | `ChinaLicensePlateType` | - | 号牌类型；传入时优先于 `color` |
| `color` | `ChinaLicensePlateColor` | - | 号牌颜色（未传 `type` 时推导类型；`black` 会结合号码自动推断港澳/领馆/使馆） |
| `side` | `'front' \| 'rear'` | `'front'` | 前后号牌（影响大型汽车单/双行、大型新能源孔位、警用汽车圆点/横杠） |
| `size` | `number` | - | 宽度（px），高度按标准比例等比缩放；不传时自适应父容器 |
| `validUntil` | `string` | - | 有效期（仅纸质临牌与临时入境生效，支持 `YYYY-MM-DD` / `YYYY.MM.DD` / `YYYY/MM/DD` / `YYYY年MM月DD日`） |
| `regionText` | `string` | - | 行驶区域（仅试验用/特型临牌与区域内临时入境生效） |
| `fromText` | `string` | - | 起点地名（仅跨区域临时入境生效） |
| `viaText` | `string` | - | 途经地名（仅跨区域临时入境生效） |
| `toText` | `string` | - | 终点地名（仅跨区域临时入境生效） |
| `idPrefix` | `string` | 自动生成 | 可选的 SVG `<defs>` ID 前缀 |

## 支持的号牌类型

- **汽车金属与新能源**：`smallCar`、`largeCar`（前单后双）、`trailer`、`smallNewEnergy`、`largeNewEnergy`（区分前后孔位）、`coachCar`、`policeCar`（前圆点后横杠）、`embassyCar`、`consulateCar`、`hkMacauCar`
- **摩托车 / 低速车 / 拖拉机**：`motorcycle`、`lightMotorcycle`、`embassyMotorcycle`、`consulateMotorcycle`、`coachMotorcycle`、`policeMotorcycle`、`lowSpeed`、`tractor`、`coachTractor`、`tempTractor`
- **纸质临时与临时入境**：`tempOrdinaryPassenger`、`tempOrdinaryOther`、`tempTestPassenger`、`tempTestOther`、`tempOversized`、`tempEntryLocalCar`、`tempEntryCrossCar`、`tempEntryLocalMotorcycle`、`tempEntryCrossMotorcycle`
- **兜底**：`unknown`

> 完整交互示例请查看[在线演示页](https://liuyuan22.github.io/china-license-plate/)。

## 开发与贡献

本地调试、构建、CI/CD 与发版说明请查阅 [CONTRIBUTING.zh-CN.md](./CONTRIBUTING.zh-CN.md)（[English](./CONTRIBUTING.md)）。

## 声明

本项目仅用于界面展示与示意，金属、新能源、低速车及拖拉机号牌主字符采用内置 SVG 矢量路径（未覆盖字符及纸质临时/临时入境布局回退至系统窄体无衬线字体），金属号牌底色为视觉近似值，不构成官方制牌软件或标准文件。

## License

[MIT](./LICENSE)
