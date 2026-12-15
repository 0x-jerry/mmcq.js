async function getImageData(
  image: HTMLImageElement,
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

export { getImageData }
