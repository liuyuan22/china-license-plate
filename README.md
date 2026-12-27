# china-license-plate

零运行时依赖的原生中国机动车号牌 SVG 渲染库，依据 **GA 36—2018《中华人民共和国机动车号牌》** 及其第 1、2 号修改单实现（拖拉机号牌参照 NY 345.1）。

- 在线演示：<https://liuyuan22.github.io/china-license-plate/>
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

## Options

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

## 发版流程

主分支（`main`）推送仅执行 CI 检查与 GitHub Pages 展示页部署，**不会**自动发布 npm。

需要发版时执行：

```bash
npm version patch   # 或 minor / major（自动更新 package.json、提交并创建 vX.Y.Z tag）
git push origin main --follow-tags
```

推送 `v*` tag 后，GitHub Actions 会自动校验版本一致性、构建、发布到 npm 并创建 GitHub Release。

## 声明

本项目仅用于界面展示与示意，字符采用系统窄体无衬线字体回退，金属号牌底色为视觉近似值，不构成官方制牌软件或标准文件。

## License

[MIT](./LICENSE)
