import { useCallback, useEffect, useRef } from 'react'
import './BorderGlow.css'

const parseHSL = (value) => {
  const match = value.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/)
  return match
    ? { h: Number(match[1]), s: Number(match[2]), l: Number(match[3]) }
    : { h: 84, s: 100, l: 62 }
}

const glowVars = (value, intensity) => {
  const { h, s, l } = parseHSL(value)
  const strengths = [100, 60, 50, 40, 30, 20, 10]
  const keys = ['', '-60', '-50', '-40', '-30', '-20', '-10']
  return Object.fromEntries(strengths.map((opacity, index) => [
    `--glow-color${keys[index]}`,
    `hsl(${h}deg ${s}% ${l}% / ${Math.min(opacity * intensity, 100)}%)`,
  ]))
}

const positions = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%']
const colorMap = [0, 1, 2, 0, 1, 2, 1]
const gradientVars = (colors) => {
  const vars = {}
  positions.forEach((position, index) => {
    vars[`--gradient-${index + 1}`] = `radial-gradient(at ${position}, ${colors[colorMap[index]]} 0px, transparent 50%)`
  })
  vars['--gradient-base'] = `linear-gradient(${colors[0]} 0 100%)`
  return vars
}

const BorderGlow = ({
  children,
  className = '',
  edgeSensitivity = 30,
  glowColor = '84 100 62',
  backgroundColor = '#080b0b',
  borderRadius = 0,
  glowRadius = 32,
  glowIntensity = 0.9,
  coneSpread = 25,
  animated = false,
  colors = ['#c8ff40', '#12505b', '#dfe7df'],
  fillOpacity = 0.18,
}) => {
  const cardRef = useRef(null)

  const updateGlow = useCallback((event) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const dx = x - cx
    const dy = y - cy
    const proximity = Math.min(Math.max(1 / Math.min(
      dx === 0 ? Infinity : cx / Math.abs(dx),
      dy === 0 ? Infinity : cy / Math.abs(dy),
    ), 0), 1)
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90
    if (angle < 0) angle += 360
    card.style.setProperty('--edge-proximity', (proximity * 100).toFixed(3))
    card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`)
  }, [])

  useEffect(() => {
    if (!animated || !cardRef.current) return undefined
    const card = cardRef.current
    card.classList.add('sweep-active')
    card.style.setProperty('--edge-proximity', '78')
    card.style.setProperty('--cursor-angle', '110deg')
    const start = requestAnimationFrame(() => card.style.setProperty('--cursor-angle', '465deg'))
    const end = setTimeout(() => {
      card.style.setProperty('--edge-proximity', '0')
      card.classList.remove('sweep-active')
    }, 1800)
    return () => {
      cancelAnimationFrame(start)
      clearTimeout(end)
    }
  }, [animated])

  return (
    <div
      ref={cardRef}
      onPointerMove={updateGlow}
      className={`border-glow-card ${className}`}
      style={{
        '--card-bg': backgroundColor,
        '--edge-sensitivity': edgeSensitivity,
        '--border-radius': `${borderRadius}px`,
        '--glow-padding': `${glowRadius}px`,
        '--cone-spread': coneSpread,
        '--fill-opacity': fillOpacity,
        ...glowVars(glowColor, glowIntensity),
        ...gradientVars(colors),
      }}
    >
      <span className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  )
}

export default BorderGlow
