<p align="center">
  <img src="https://raw.githubusercontent.com/liuyuan22/china-license-plate/main/demo/public/logo.svg" width="96" height="96" alt="china-license-plate" />
</p>

<h1 align="center">china-license-plate</h1>

<p align="center">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

Zero-dependency vanilla SVG renderer for China motor vehicle license plates, following **GA 36—2018** and its **Amendments No. 1 & No. 2** (tractor plates follow NY 345.1).

- Live Demo: <https://liuyuan22.github.io/china-license-plate/>
- Built-in SVG vector glyphs for metal, new-energy, low-speed, and tractor plates
- Fully inlined styles — one `import` and zero extra CSS required
- ESM, CJS, and full TypeScript type definitions included
- Zero runtime dependencies — works with Vanilla JS, Vue, React, or any frontend stack

## Installation

```bash
npm install china-license-plate
# or
pnpm add china-license-plate
# or
yarn add china-license-plate
```

## Quick Start

### 1. Mount to DOM (Recommended)

```ts
import { mountLicensePlate } from 'china-license-plate';

const plate = mountLicensePlate(document.getElementById('app')!, {
  plateNo: '京AD12345',
  type: 'smallNewEnergy',
  size: 200
});

// Update in place
plate.update({
  plateNo: '京A12345D',
  type: 'largeNewEnergy',
  side: 'rear',
  size: 240
});

// Remove from DOM
plate.destroy();
```

### 2. HTML String (Container with Full Inline Styles)

```ts
import { renderLicensePlate } from 'china-license-plate';

const html = renderLicensePlate({
  plateNo: '京AF0236',
  color: 'blue',
  size: 160
});
```

### 3. Pure `<svg>` String

```ts
import { renderLicensePlateSvg } from 'china-license-plate';

const svg = renderLicensePlateSvg({
  plateNo: '京A0006警',
  type: 'policeCar',
  side: 'rear'
});
```

### 4. Temporary Paper & Temporary Entry Plates

```ts
// Ordinary temporary plate (Amendment No. 1: sky-blue pattern, no restricted-area row on front)
renderLicensePlate({
  plateNo: '京A00001',
  type: 'tempOrdinaryPassenger',
  validUntil: '2026-12-31',
  size: 200
});

// Test / oversized temporary plate (brown-yellow pattern, keeps restricted-area row)
renderLicensePlate({
  plateNo: '京A0000试',
  type: 'tempTestPassenger',
  validUntil: '2026-12-31',
  regionText: '北京市',
  size: 200
});

// Cross-region temporary entry car plate (supports fromText / viaText / toText)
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

### 5. Responsive Container

Omit `size` to scale proportionally and fit the parent container:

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

Mounts a license plate into the given `HTMLElement` and returns:

- `element`: mounted root `HTMLDivElement`
- `update(nextOptions)`: updates the plate in place
- `destroy()`: removes the plate element from the DOM

### `renderLicensePlate(options)`

Returns an HTML string containing the wrapper `<div>` with full inline styles and the `<svg>`.

### `renderLicensePlateSvg(options)`

Returns only the `<svg>...</svg>` string with `display:block;width:100%;height:100%` inline styles.

### `ChinaLicensePlateOptions`

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `plateNo` | `string` | Required | Plate number (spaces, dots, hyphens are stripped and uppercased automatically) |
| `type` | `ChinaLicensePlateType` | - | Explicit plate type; takes precedence over `color` |
| `color` | `ChinaLicensePlateColor` | - | Plate color (infers type when `type` is omitted; `black` checks suffix/position for embassy, consulate, or HK/Macau) |
| `side` | `'front' \| 'rear'` | `'front'` | Front or rear plate (affects large car single/double row, large NEV hole positions, and police dot/dash separator) |
| `size` | `number` | - | Plate width in px (height scales proportionally); omit to fit parent container |
| `validUntil` | `string` | - | Validity date (paper temporary & entry plates only; supports `YYYY-MM-DD`, `YYYY.MM.DD`, `YYYY/MM/DD`, `YYYY年MM月DD日`) |
| `regionText` | `string` | - | Restricted driving area (test/oversized temporary & local temporary entry plates only) |
| `fromText` | `string` | - | Origin city/port (cross-region temporary entry plates only) |
| `viaText` | `string` | - | Via city (cross-region temporary entry plates only) |
| `toText` | `string` | - | Destination city (cross-region temporary entry plates only) |
| `idPrefix` | `string` | Auto | Optional SVG `<defs>` ID prefix |

## Supported Plate Types

- **Metal Cars & NEV**: `smallCar`, `largeCar` (single front / double rear), `trailer`, `smallNewEnergy`, `largeNewEnergy` (distinct front/rear mounting holes), `coachCar`, `policeCar` (dot front / dash rear), `embassyCar`, `consulateCar`, `hkMacauCar`
- **Motorcycles / Low-speed / Tractors**: `motorcycle`, `lightMotorcycle`, `embassyMotorcycle`, `consulateMotorcycle`, `coachMotorcycle`, `policeMotorcycle`, `lowSpeed`, `tractor`, `coachTractor`, `tempTractor`
- **Paper Temporary & Temporary Entry**: `tempOrdinaryPassenger`, `tempOrdinaryOther`, `tempTestPassenger`, `tempTestOther`, `tempOversized`, `tempEntryLocalCar`, `tempEntryCrossCar`, `tempEntryLocalMotorcycle`, `tempEntryCrossMotorcycle`
- **Fallback**: `unknown`

> See the [online demo](https://liuyuan22.github.io/china-license-plate/) for interactive examples and all plate styles.

## Development & Contributing

Please see [CONTRIBUTING.md](./CONTRIBUTING.md) ([简体中文](./CONTRIBUTING.zh-CN.md)).

## Disclaimer

For UI display and illustration purposes only. Metal, new-energy, low-speed, and tractor plate characters use built-in SVG vector paths (uncovered characters and paper temporary/entry layouts fall back to system condensed sans-serif fonts), and metal plate colors are visual approximations. This package is not official plate-manufacturing software.

## License

[MIT](./LICENSE)
