# [MMCQ.JS][mmcq]

[English](./readme.md) | 中文

> `MMCQ (modified median cut quantization)`，名称来自 Leptonica 库 (http://www.leptonica.com/)。

提取图片主色调，支持 WebAssembly。

不到 300 行源码，零依赖。

[在线示例](https://0x-jerry.github.io/mmcq.js)

## 安装

```sh
bun add mmcq.js
# or
yarn add mmcq.js
# or
npm install mmcq.js
```

或者通过 CDN：

```html
<script src="https://cdn.jsdelivr.net/npm/mmcq.js@latest/dist/index.global.js"></script>
<script>
  console.log(window.MMCQJS)
</script>
```

## 用法

```ts
import { mmcq, preloadWasm } from 'mmcq.js'

// 可选：提前加载 wasm，避免首次调用时的加载延迟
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

## 开发

安装 wasm-pack: https://rustwasm.github.io/wasm-pack/installer/

1. 构建 wasm

```sh
bun run wasm
```

2. 启动开发服务器

```sh
bun install

bun run dev
# or
bun run dev:wasm
```

[mmcq]: https://www.wikiwand.com/en/Median_cut

## 贡献

欢迎各种形式的贡献！
