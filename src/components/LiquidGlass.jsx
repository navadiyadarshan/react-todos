import { useEffect, useId, useRef, useState } from 'react'
import { buildFilterSvg, generateDisplacementBlobUrl } from '../lib/liquidGlass.js'

// Chromium bends what is behind the glass. Safari and Firefox can't use an SVG filter there, so
// they get frosted glass, and visitors who ask for less transparency get a solid surface.
function detectMode() {
  if (window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return 'solid'
  const ua = navigator.userAgent
  const isSafari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|OPR/.test(ua)
  return !isSafari && CSS.supports('backdrop-filter', 'url(#x)') ? 'liquid' : 'frosted'
}

// bevel: width of the rim that bends light. scale: how far it bends. aberration: colour fringe.
// frost: extra blur. tint: how white the glass is, from 0 to 1.
function LiquidGlass({ children, className = '', radius = 999, bevel = 24, scale = 64, aberration = 8, frost = 1.5, tint = 0.5 }) {
  const reactId = useId().replace(/:/g, '')
  const rootRef = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [filter, setFilter] = useState(null)
  // Built pages start frosted, because the browser is only known once the page runs.
  const [mode, setMode] = useState('frosted')

  useEffect(() => setMode(detectMode()), [])

  useEffect(() => {
    if (mode !== 'liquid') return undefined
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize[0]
      setSize({ w: Math.round(box.inlineSize), h: Math.round(box.blockSize) })
    })
    observer.observe(rootRef.current)
    return () => observer.disconnect()
  }, [mode])

  useEffect(() => {
    const { w, h } = size
    if (w <= 1 || h <= 1) return undefined
    let cancelled = false
    let url = null

    const build = async () => {
      url = await generateDisplacementBlobUrl({
        width: w,
        height: h,
        radius: Math.min(radius, w / 2, h / 2),
        bevelDepth: Math.min(bevel, w / 2, h / 2),
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      })
      // Decode the map before the filter uses it, so the glass never flashes.
      const img = new Image()
      img.src = url
      await img.decode()
      if (cancelled) return
      // Browsers cache filter output by id, so each size gets its own.
      const id = `glass-${reactId}-${w}x${h}`
      setFilter({ id, svg: buildFilterSvg({ id, mapUrl: url, width: w, height: h, scale, aberration, frost }) })
    }
    // Without the filter the glass stays frosted, which is a fine result.
    build().catch(() => {}).finally(() => cancelled && url && URL.revokeObjectURL(url))

    return () => {
      cancelled = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [size, radius, bevel, scale, aberration, frost, reactId])

  const backdrop = mode === 'solid' ? 'none'
    : filter ? `url(#${filter.id})`
      : 'blur(14px)'

  return (
    <div ref={rootRef} className={`glass ${className}`} data-refract={Boolean(filter)}
      style={{
        borderRadius: radius,
        backgroundColor: mode === 'solid' ? '#fff' : `rgb(255 255 255 / var(--glass-tint, ${tint}))`,
        backdropFilter: backdrop,
        WebkitBackdropFilter: backdrop,
      }}>
      {filter && <span key={filter.id} className="glass-filter" aria-hidden="true" dangerouslySetInnerHTML={{ __html: filter.svg }} />}
      {children}
    </div>
  )
}

export default LiquidGlass
