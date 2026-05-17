import { useEffect, useMemo, useState } from 'react'

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve(src)
    image.onerror = () => resolve(src)
    image.src = src
    if (image.complete) {
      resolve(src)
    }
  })
}

function loadFont(font) {
  if (typeof document === 'undefined' || !document.fonts) {
    return Promise.resolve(font)
  }

  return document.fonts
    .load(font)
    .then(() => document.fonts.ready)
    .catch(() => undefined)
}

export function useAssetsPreload() {
  const assets = useMemo(() => {
    const assetModules = import.meta.glob('../assets/*.{png,jpg,jpeg,svg,webp}', {
      eager: true,
      query: '?url',
      import: 'default',
    })

    return Object.values(assetModules)
  }, [])

  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    const fontTasks = [
      "1em 'Poppins'",
      "1em 'JetBrains Mono'",
      "1em 'IBM Plex Mono'",
      "1em 'Pacifico'",
    ]

    const tasks = [
      ...assets.map((src) => () => loadImage(src)),
      ...fontTasks.map((font) => () => loadFont(font)),
    ]

    const total = tasks.length
    let completed = 0

    const minDelay = new Promise((resolve) => {
      window.setTimeout(resolve, 700)
    })

    Promise.all(
      tasks.map((task) =>
        task().finally(() => {
          completed += 1
          if (!cancelled) {
            setProgress(Math.round((completed / total) * 100))
          }
        }),
      ),
    )
      .then(() => minDelay)
      .then(() => {
        if (!cancelled) {
          setProgress(100)
          setReady(true)
        }
      })

    return () => {
      cancelled = true
    }
  }, [assets])

  return { progress, ready }
}
