export function drawGrassPattern(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  const gradient = ctx.createRadialGradient(
    width / 2, height / 2, 50,
    width / 2, height / 2, Math.max(width, height)
  )
  gradient.addColorStop(0, '#2d7a3e')
  gradient.addColorStop(0.5, '#1f5e2d')
  gradient.addColorStop(1, '#154520')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)

  ctx.save()
  ctx.globalAlpha = 0.08
  for (let i = 0; i < height; i += 6) {
    ctx.fillStyle = i % 12 === 0 ? '#ffffff' : '#000000'
    ctx.fillRect(0, i, width, 3)
  }
  ctx.restore()

  ctx.save()
  ctx.globalAlpha = 0.04
  for (let x = 0; x < width; x += 20) {
    for (let y = 0; y < height; y += 20) {
      ctx.fillStyle = '#ffff00'
      ctx.beginPath()
      ctx.arc(x + Math.random() * 10, y + Math.random() * 10, 1, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()
}

export function drawSlopeIndicator(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  direction: number,
  angle: number
) {
  ctx.save()
  const intensity = Math.min(angle * 20, 0.6)
  ctx.globalAlpha = intensity * 0.3

  const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius)
  grad.addColorStop(0, 'rgba(100, 200, 255, 0.3)')
  grad.addColorStop(1, 'rgba(100, 200, 255, 0)')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
  ctx.fill()

  ctx.globalAlpha = intensity
  ctx.strokeStyle = '#4fc3f7'
  ctx.lineWidth = 2

  const arrows = 5
  for (let i = 0; i < arrows; i++) {
    const a = (i / arrows) * Math.PI * 2 + direction
    const startR = radius * 0.5
    const endR = radius * 0.8
    const sx = centerX + Math.cos(a) * startR
    const sy = centerY + Math.sin(a) * startR
    const ex = centerX + Math.cos(a) * endR
    const ey = centerY + Math.sin(a) * endR

    ctx.beginPath()
    ctx.moveTo(sx, sy)
    ctx.lineTo(ex, ey)
    ctx.stroke()

    const headLen = 8
    ctx.beginPath()
    ctx.moveTo(ex, ey)
    ctx.lineTo(
      ex - headLen * Math.cos(a - 0.4),
      ey - headLen * Math.sin(a - 0.4)
    )
    ctx.moveTo(ex, ey)
    ctx.lineTo(
      ex - headLen * Math.cos(a + 0.4),
      ey - headLen * Math.sin(a + 0.4)
    )
    ctx.stroke()
  }

  ctx.restore()
}

export function drawObstacle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  type: 'sand' | 'water'
) {
  ctx.save()

  if (type === 'sand') {
    const grad = ctx.createRadialGradient(
      x + width / 2, y + height / 2, 10,
      x + width / 2, y + height / 2, Math.max(width, height)
    )
    grad.addColorStop(0, '#e8c874')
    grad.addColorStop(1, '#c4a04a')
    ctx.fillStyle = grad

    ctx.beginPath()
    ctx.roundRect(x, y, width, height, 12)
    ctx.fill()

    ctx.globalAlpha = 0.3
    ctx.fillStyle = '#8b6914'
    for (let i = 0; i < 20; i++) {
      const px = x + Math.random() * width
      const py = y + Math.random() * height
      ctx.beginPath()
      ctx.arc(px, py, 1 + Math.random() * 2, 0, Math.PI * 2)
      ctx.fill()
    }
  } else {
    const grad = ctx.createLinearGradient(x, y, x, y + height)
    grad.addColorStop(0, '#4a90d9')
    grad.addColorStop(1, '#1e5799')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.roundRect(x, y, width, height, 8)
    ctx.fill()
  }

  ctx.restore()
}

export function drawHole(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number
) {
  ctx.save()

  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
  ctx.beginPath()
  ctx.arc(x + 2, y + 3, radius + 2, 0, Math.PI * 2)
  ctx.fill()

  const holeGrad = ctx.createRadialGradient(x, y, 0, x, y, radius)
  holeGrad.addColorStop(0, '#0a0a0a')
  holeGrad.addColorStop(0.7, '#1a1a1a')
  holeGrad.addColorStop(1, '#2a2a2a')
  ctx.fillStyle = holeGrad
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 2
  ctx.globalAlpha = 0.5
  ctx.beginPath()
  ctx.arc(x, y, radius - 1, 0, Math.PI * 2)
  ctx.stroke()

  ctx.restore()

  ctx.save()
  const flagPoleX = x + radius * 0.3
  const flagPoleTop = y - radius * 4
  const flagPoleBottom = y - radius

  ctx.strokeStyle = '#8b4513'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(flagPoleX, flagPoleTop)
  ctx.lineTo(flagPoleX, flagPoleBottom)
  ctx.stroke()

  ctx.fillStyle = '#c41e3a'
  ctx.beginPath()
  ctx.moveTo(flagPoleX, flagPoleTop)
  ctx.lineTo(flagPoleX + 35, flagPoleTop + 10)
  ctx.lineTo(flagPoleX, flagPoleTop + 22)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = '#8b0000'
  ctx.lineWidth = 1
  ctx.stroke()

  ctx.restore()
}

export function drawBall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number
) {
  ctx.save()

  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)'
  ctx.beginPath()
  ctx.ellipse(x + 3, y + 4, radius * 1.1, radius * 0.6, 0, 0, Math.PI * 2)
  ctx.fill()

  const ballGrad = ctx.createRadialGradient(
    x - radius * 0.3, y - radius * 0.3, 0,
    x, y, radius
  )
  ballGrad.addColorStop(0, '#ffffff')
  ballGrad.addColorStop(0.6, '#e8e8e8')
  ballGrad.addColorStop(1, '#c0c0c0')
  ctx.fillStyle = ballGrad
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()

  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.strokeStyle = 'rgba(150, 150, 150, 0.4)'
  ctx.lineWidth = 1
  const dimples = 6
  for (let i = 0; i < dimples; i++) {
    const angle = (i / dimples) * Math.PI * 2
    const dx = Math.cos(angle) * radius * 0.5
    const dy = Math.sin(angle) * radius * 0.5
    ctx.beginPath()
    ctx.arc(dx, dy, radius * 0.15, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()

  ctx.save()
  ctx.globalAlpha = 0.7
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(x - radius * 0.35, y - radius * 0.35, radius * 0.25, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

export function drawAimLine(
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  angle: number,
  power: number
) {
  ctx.save()
  const length = 50 + (power / 100) * 200

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)'
  ctx.lineWidth = 3
  ctx.setLineDash([10, 8])
  ctx.lineDashOffset = 0

  ctx.beginPath()
  ctx.moveTo(startX, startY)
  ctx.lineTo(
    startX + Math.cos(angle) * length,
    startY + Math.sin(angle) * length
  )
  ctx.stroke()

  ctx.setLineDash([])
  const arrowX = startX + Math.cos(angle) * length
  const arrowY = startY + Math.sin(angle) * length
  const headLen = 15

  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
  ctx.beginPath()
  ctx.moveTo(arrowX, arrowY)
  ctx.lineTo(
    arrowX - headLen * Math.cos(angle - 0.4),
    arrowY - headLen * Math.sin(angle - 0.4)
  )
  ctx.lineTo(
    arrowX - headLen * Math.cos(angle + 0.4),
    arrowY - headLen * Math.sin(angle + 0.4)
  )
  ctx.closePath()
  ctx.fill()

  ctx.restore()
}

export function drawTrail(
  ctx: CanvasRenderingContext2D,
  trail: { x: number; y: number }[]
) {
  if (trail.length < 2) return

  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  for (let i = 1; i < trail.length; i++) {
    const alpha = (i / trail.length) * 0.6
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(trail[i - 1].x, trail[i - 1].y)
    ctx.lineTo(trail[i].x, trail[i].y)
    ctx.stroke()
  }

  ctx.restore()
}
