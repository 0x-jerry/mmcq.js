import React, { useState } from 'react'
import { mmcq, Color, preloadWasm } from '../src'
import { getImageData } from './utils'

preloadWasm()

interface MMCQResult {
  time: number
  colors: Color[]
}

function App() {
  const len = 8

  const [configs, setConfigs] = useState({
    count: len,
    image: 0.1,
    algorithm: 5,
  })

  const [file, setFile] = useState<File | null>(null)

  const [copied, setCopied] = useState('')

  const defaultResult: Record<string, MMCQResult> = {
    native: {
      time: 0,
      colors: Array(len)
        .fill(0)
        .map(() => new Color(255, 255, 255)),
    },
    webAssembly: {
      time: 0,
      colors: Array(len)
        .fill(0)
        .map(() => new Color(255, 255, 255)),
    },
  }

  const [result, setResult] = useState(defaultResult)

  const images = Array(6)
    .fill(0)
    .map((_, i) => `./images/${i + 1}.jpg`)

  async function handleImageClick(e: React.MouseEvent<HTMLImageElement>) {
    const target = e.target as HTMLImageElement
    const data = await getImageData(target, configs.image)

    useNative(data)

    await useWebAssembly(data)
  }

  async function useNative(data: Uint8ClampedArray) {
    const time = Date.now()

    const colors = await mmcq(data, configs)

    const endTime = Date.now()

    setResult((result) => ({
      ...result,
      native: {
        colors,
        time: endTime - time,
      },
    }))
  }

  async function useWebAssembly(data: Uint8ClampedArray) {
    const time = Date.now()

    const colors = await mmcq(data, { ...configs, useWebAssembly: true })

    const endTime = Date.now()

    setResult((result) => ({
      ...result,
      webAssembly: {
        colors: colors,
        time: endTime - time,
      },
    }))
  }

  function handleInputChanged(
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'image' | 'algorithm',
  ) {
    setConfigs({ ...configs, [type]: +e.target.value })
  }

  function onFileChanged(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.item(0)
    if (!file) return
    setFile(file)
    event.target.value = ''

    const img = new Image()

    img.onload = async () => {
      const data = await getImageData(img, configs.image)

      useNative(data)

      useWebAssembly(data)
    }

    img.src = URL.createObjectURL(file)
  }

  async function copyColor(key: string, hex: string) {
    try {
      await navigator.clipboard.writeText(hex)
    } catch {
      return
    }
    setCopied(key)
    setTimeout(() => setCopied((cur) => (cur === key ? '' : cur)), 1200)
  }

  return (
    <div className="app">
      <h1 className="title">
        <a href="https://github.com/0x-jerry/mmcq.js">MMCQ.JS</a>{' '}
        <span className="title-sub">Demo</span>
      </h1>

      <div className="panel">
        <div className="settings">
          <div className="setting">
            <span className="setting-label">Color depth</span>
            <div className="setting-control">
              <input
                type="range"
                value={configs.algorithm}
                min="3"
                max="8"
                onChange={(e) => handleInputChanged(e, 'algorithm')}
              />
              <span className="setting-value">{configs.algorithm}</span>
            </div>
          </div>
          <div className="setting">
            <span className="setting-label">Image quality</span>
            <div className="setting-control">
              <input
                type="range"
                value={configs.image}
                min="0.1"
                step="0.1"
                max="1"
                onChange={(e) => handleInputChanged(e, 'image')}
              />
              <span className="setting-value">
                {configs.image.toFixed(1)}
              </span>
            </div>
          </div>
          <div className="setting">
            <span className="setting-label">Custom image</span>
            <div className="setting-control">
              <label className="upload">
                <span>Choose Image</span>
                <input
                  hidden
                  type="file"
                  onChange={onFileChanged}
                  accept=".jpeg,.jpg,.png,.webp"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="divider" />
        {Object.entries(result).map(([name, res]) => (
          <div className="result" key={name}>
            <div className="result-header">
              <span className="result-name">{name}</span>
              <span className="result-time">{res.time}ms</span>
            </div>
            <div className="swatches">
              {res.colors.map((color, i) => {
                const key = `${name}-${i}`
                const isCopied = copied === key
                return (
                  <button
                    type="button"
                    className={`swatch${isCopied ? ' copied' : ''}`}
                    key={`color${i}`}
                    title="Click to copy"
                    onClick={() => copyColor(key, color.hex)}
                  >
                    <span
                      className="color"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="hex">
                      {isCopied ? 'Copied!' : color.hex.toUpperCase()}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="imgs">
        {file && (
          <div className="img">
            <img
              src={URL.createObjectURL(file)}
              onClick={handleImageClick}
            ></img>
          </div>
        )}

        {images.map((p) => (
          <div className="img" key={p}>
            <img src={p} onClick={handleImageClick} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function app() {
  return <App />
}
