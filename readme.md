# [MMCQ.JS][mmcq]

English | [中文](./readme.zh-CN.md)

> `MMCQ (modified median cut quantization)`, the name is from the Leptonica library (http://www.leptonica.com/).

Extract prominent colors from an image, with WebAssembly support.

Under 300 lines of source code, zero dependencies.

[Online Demo](https://0x-jerry.github.io/mmcq.js)

## Install

```sh
bun add mmcq.js
# or
yarn add mmcq.js
# or
npm install mmcq.js
```

Or via CDN:

```html
<script src="https://cdn.jsdelivr.net/npm/mmcq.js@latest/dist/index.global.js"></script>
<script>
  console.log(window.MMCQJS)
</script>
```

## Usage

```ts
import { mmcq, preloadWasm } from 'mmcq.js'

// Optional: load wasm ahead of time to avoid the delay on first call
preloadWasm()

main()

async function main() {
  const img = document.getElementById('img-id') as HTMLImageElement
  const data = await getImageData(img, 1)

  const colors = await mmcq(data, {
    count: 8,
    colorDepth: 5,
    useWebAssembly: true,
  })

  colors.forEach((color) => console.log(color.hex, color.rgb))
}

// --------- utils
async function getImageData(
  image: HTMLImageElement,
  /**
   * 0.1 - 1
   **/
  imageQuality: number,
): Promise<Uint8ClampedArray> {
  await image.decode()

  const width = Math.max(1, Math.round(image.naturalWidth * imageQuality))
  const height = Math.max(1, Math.round(image.naturalHeight * imageQuality))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d', {
    willReadFrequently: true,
    colorSpace: 'srgb',
  })
  if (!ctx) throw new Error('2d context unavailable')

  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, width, height)

  return ctx.getImageData(0, 0, width, height).data
}
```

## Development

Install wasm-pack: https://rustwasm.github.io/wasm-pack/installer/

1. Build wasm

```sh
bun run wasm
```

2. Start dev server

```sh
bun install

bun run dev
# or
bun run dev:wasm
```

[mmcq]: https://www.wikiwand.com/en/Median_cut

## Contribute

All kinds of contributions are welcome!
