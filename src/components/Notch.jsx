import { useEffect, useRef, useState } from 'react'

const HEADER = 76 // height of the header
const EDGE = 12 // page edge above the blue panel
const TOP = 20 // where the menu bar starts
const BOTTOM = 68 // where it ends
const R = (BOTTOM - TOP) / 2
const K = R * 0.5523 // makes a cubic curve follow a quarter circle

// Both shapes use the same commands in the same order, so CSS can morph one into the other.
function notchPath(width, c) {
  const x = (n) => width - n
  const mid = (EDGE + HEADER) / 2
  const q = (HEADER - EDGE) / 4
  return `M0 ${EDGE}C${c / 4} ${EDGE} ${c * 0.375} ${EDGE + q} ${c / 2} ${mid}`
    + `C${c * 0.625} ${HEADER - q} ${c * 0.75} ${HEADER} ${c} ${HEADER}L${x(c)} ${HEADER}`
    + `C${x(c * 0.75)} ${HEADER} ${x(c * 0.625)} ${HEADER - q} ${x(c / 2)} ${mid}`
    + `C${x(c * 0.375)} ${EDGE + q} ${x(c / 4)} ${EDGE} ${width} ${EDGE}`
    // Reaches up into the page edge, so no hairline shows between them on sharp screens.
    + `L${width} ${EDGE / 2}L0 ${EDGE / 2}Z`
}

function pillPath(width, c) {
  const x = (n) => width - n
  const mid = TOP + R
  return `M${c + R} ${TOP}C${c + R - K} ${TOP} ${c} ${mid - K} ${c} ${mid}`
    + `C${c} ${mid + K} ${c + R - K} ${BOTTOM} ${c + R} ${BOTTOM}L${x(c + R)} ${BOTTOM}`
    + `C${x(c + R - K)} ${BOTTOM} ${x(c)} ${mid + K} ${x(c)} ${mid}`
    + `C${x(c)} ${mid - K} ${x(c + R - K)} ${TOP} ${x(c + R)} ${TOP}`
    + `L${x(c + R)} ${TOP}L${c + R} ${TOP}Z`
}

// The curved cut-out behind the menu. When lifted it pulls in and rounds into the glass pill.
function Notch({ lifted }) {
  const ref = useRef(null)
  const [size, setSize] = useState({ width: 0, curve: 0 })

  useEffect(() => {
    const el = ref.current
    const observer = new ResizeObserver(() => {
      setSize({ width: el.offsetWidth, curve: -parseFloat(getComputedStyle(el).left) })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const { width, curve } = size
  const path = width > 0 ? `path("${lifted ? pillPath(width, curve) : notchPath(width, curve)}")` : undefined
  return <span ref={ref} className="notch" aria-hidden="true" style={{ clipPath: path }} />
}

export default Notch
