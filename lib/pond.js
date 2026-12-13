// Articulate the original fish.svg silhouette along three connected segments.
// Each joint carries the next one, keeping the forked fin attached as it swings.
function fishOutline(waist, back, tail) {
  const x1 = 40.66, y1 = 11.2
  const x2 = x1 + 9.5 * Math.cos(waist), y2 = y1 + 9.5 * Math.sin(waist)
  const x3 = x2 + 9.5 * Math.cos(back), y3 = y2 + 9.5 * Math.sin(back)
  const sin = Math.sin(tail), cos = Math.cos(tail)
  const fin = (u, v) => `${(x3 + u*cos - v*sin).toFixed(2)} ${(y3 + u*sin + v*cos).toFixed(2)}`
  return `M0 19.13 C.88 16.05 4.65 10.85 11.21 8.57 C20 5.6 33 6.4 ${x1} 8.6
    C44 9 ${x2} ${y2-2} ${x3} ${y3-3}
    C${fin(4,-4)} ${fin(8,-5)} ${fin(12,-5)}
    Q${fin(10,-2)} ${fin(5.5,-1)} Q${fin(8,0)} ${fin(9,1)}
    L${fin(14,5)} Q${fin(7,6)} ${fin(3,4)}
    C${fin(0,3)} ${x2} ${y2+2} ${x1} 13.8
    C34 18.1 22 21.1 15.17 21.77 C10.55 23.09 2.64 21.77 0 19.13Z`
}

const clamp = (n, min, max) => Math.max(min, Math.min(max, n))

// Draw a fish at its place and heading. A wave travels down the spine, and
// the tail lags the body during turns.
function drawFish(f, dt = 0, speed = f.speed, turn = 0) {
  f.beat += dt * (5 + speed * .08)
  f.bend += (clamp(turn, -3.5, 3.5) - f.bend) * (1 - Math.exp(-dt * 8))
  const stroke = clamp(speed / 45, .55, 1.45)
  const wave = (lag, amplitude) => stroke * amplitude * Math.sin(f.beat - lag)
  const waist = wave(0, .13) - .04 * f.bend
  const back = wave(1.1, .51) - .10 * f.bend
  const tail = wave(2.2, .83) - .15 * f.bend
  f.body.setAttribute('d', fishOutline(waist, back, tail))
  f.el.style.transform = `translate3d(${f.x}px,${f.y}px,0) rotate(${f.angle + Math.PI + .26 + wave(-1, .055)}rad) translate(-25%,-40%)`
}

// A ripple: one thick pink ring that widens and fades. It grows by size
// rather than scale, so its stroke stays an even width. The cursor's wake
// uses smaller, thinner, fainter ones.
function ripple(layer, { x, y }, diameter = 140, delay = 0, { stroke = 3, opacity = 1, duration = 1100 } = {}) {
  const ring = document.createElement('span')
  ring.style.cssText = `position:absolute;left:${x}px;top:${y}px;translate:-50% -50%;border:${stroke}px solid var(--pink);border-radius:50%;box-sizing:border-box;pointer-events:none`
  layer.append(ring)
  const start = Math.min(12, diameter * .2)
  const run = ring.animate([
    { width: `${start}px`, height: `${start}px`, opacity, easing: 'cubic-bezier(.2,.6,.35,1)' },
    { width: `${diameter * .6}px`, height: `${diameter * .6}px`, opacity, offset: .45, easing: 'cubic-bezier(.3,.5,.4,1)' },
    { width: `${diameter}px`, height: `${diameter}px`, opacity: 0 }
  ], { duration, delay, fill: 'both' })
  run.onfinish = run.oncancel = () => ring.remove()
}

// Two fish that meet play a short game of tag: the one coming from behind
// gives chase, the other darts off in a curve, and a small ring marks where
// they touched. Afterwards each rests a while before it plays again.
// Returns the steering for this fish while it plays, or null.
function tag(f, others, t, touched) {
  const game = f.play
  if (game && (t > game.until || !others.includes(game.partner))) {
    f.play = null
    f.rest = t + 7 + Math.random() * 6
  }
  if (!f.play && t > (f.rest ?? 0) && !(f.dash > .3)) {
    for (const o of others) {
      if (o === f || o.play || t < (o.rest ?? 0) || o.dash > .3) continue
      const dx = o.x - f.x, dy = o.y - f.y
      if (Math.hypot(dx, dy) > 90) continue
      const behind = Math.cos(f.angle) * dx + Math.sin(f.angle) * dy > 0
      const [chaser, runner] = behind ? [f, o] : [o, f]
      const until = t + 1.4 + Math.random() * .6
      chaser.play = { chase: true, partner: runner, start: t, until }
      runner.play = { chase: false, partner: chaser, start: t, until, side: Math.random() < .5 ? -1 : 1 }
      touched({ x: (f.x + o.x) / 2, y: (f.y + o.y) / 2 })
      break
    }
  }
  if (!f.play) return null
  const { partner, chase, start, until, side } = f.play
  const dx = partner.x - f.x, dy = partner.y - f.y
  const left = clamp((until - t) / (until - start), 0, 1)
  return chase
    ? { dx, dy, strength: 3.5, boost: 1 + 1.3 * left }
    : { dx: -dx - side * dy, dy: -dy + side * dx, strength: 3.5, boost: 1 + 2 * left }
}
const touchRing = { stroke: 1.5, opacity: .5, duration: 900 }

// Positions and speeds are in CSS pixels and seconds.
export function startPond(root) {
  const water = root.querySelector('.water')
  const leaves = [...root.querySelectorAll('.pond i')]
  const copy = [...root.querySelectorAll('.intro, ul')]
  const portrait = root.querySelector('h1')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const listen = (el, name, fn) => el.addEventListener(name, fn, { signal: events.signal, passive: true })
  // The starting fish arrive in seconds after the visitor's pointer first
  // enters the hero: the one from the left alone, then the next two almost
  // together, then the last two one after the other. The fifth comes in
  // from the right, like the third.
  const fish = [...water.querySelectorAll('svg')].map((el, i) => ({
    el, body: el.querySelector('path'), index: i, beat: i * 2.4, bend: 0, phase: i * 2.4, fromTop: i === 1, delay: [0, 1.8, 2.2, 3.6, 4.8][i],
    angle: i === 1 ? Math.PI / 2 : i === 2 || i === 4 ? Math.PI : 0, speed: 21 + i % 3 * 3, entering: true
  }))
  // How many fish the pond holds: five, or fewer on narrow screens. A
  // double-click adds a fish there, and the longest-swimming one swims away.
  const capacity = () => w < 600 ? 2 : w < 1100 ? 3 : 5
  const entryHeights = [.38, .14, .73, .85, .5]
  let swimTime = 0
  const inRange = (f, point) => {
    if (!point) return 0
    const radius = clamp(w * .28, 140, 260)
    const distance = Math.hypot(f.x - point.x, f.y - point.y)
    return clamp((radius - distance) / (radius * .35), 0, 1)
  }
  let started = false
  let w, h, school, pads, boxes, pointer, frame, previous, visible = false

  const paint = drawFish

  // Each pad's resting angle, set so its notch faces the way it does in the
  // 2025 portfolio (the artwork's notch points down at 0°). Pads never move;
  // they only turn a few degrees back and forth, each at its own pace. They
  // can't be clicked or dragged.
  const angles = [-55, -135, 165, 105, -146, 155]
  const SWAY = 2.5 * Math.PI / 180
  let photo
  function drawPad(p, t = 0) {
    const sway = motion.matches ? 0 : SWAY * Math.sin(t * .45 + p.index * 1.9)
    p.el.style.rotate = `${(angles[p.index] ?? 0) * Math.PI / 180 + sway}rad`
  }

  function layout() {
    const bounds = water.getBoundingClientRect()
    const oldW = w, oldH = h
    w = bounds.width
    h = bounds.height
    if (!w || !h) return
    if (pointer && oldW && oldH) {
      pointer.x *= w / oldW
      pointer.y *= h / oldH
    }
    const image = portrait.getBoundingClientRect()
    photo = { left: image.left - bounds.left, right: image.left + image.width - bounds.left,
      top: image.top - bounds.top, bottom: image.top + image.height - bounds.top }
    const base = capacity()
    school = fish.filter(f => f.added || f.index < base)
    fish.forEach((f) => {
      const i = f.index
      f.el.style.display = school.includes(f) && (f.active || motion.matches) ? 'block' : 'none'
      if (f.added) {
        if (oldW && oldH) { f.x *= w / oldW; f.y *= h / oldH }
      } else if (f.active && oldW && oldH) {
        f.x *= w / oldW
        f.y *= h / oldH
      } else {
        const inset = motion.matches ? w * .14 : -18
        f.x = f.fromTop ? w * .74 : i === 2 || i === 4 ? w - inset : inset
        f.y = f.fromTop && !motion.matches ? -18 : entryHeights[i] * h
      }
      paint(f, 0)
    })
    boxes = copy.map(el => {
      const r = el.getBoundingClientRect()
      return { x: r.left - bounds.left, y: r.top - bounds.top, w: r.width, h: r.height }
    })
    pads = leaves.map((el, i) => {
      const pad = pads?.[i] ?? { el, index: i }
      const r = el.getBoundingClientRect()
      pad.x = r.left + r.width/2 - bounds.left
      pad.y = r.top + r.height/2 - bounds.top
      pad.radius = el.offsetWidth/2
      drawPad(pad)
      return pad
    })
  }

  function point(e) {
    const r = water.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top, time: performance.now() }
  }
  function follow(e) {
    if (motion.matches) return
    pointer = point(e)
    pointer.y = clamp(pointer.y, 0, h)
    started = true
  }
  listen(root, 'pointerenter', follow)
  // A double-click drops a new fish into the pond there. If that makes more
  // than the pond holds, the fish that has been swimming longest leaves:
  // one still waiting to swim in is simply dropped, otherwise it turns for
  // the nearer side and slowly swims off.
  let born = 0
  function addFish(pos) {
    const el = fish[0].el.cloneNode(true)
    // Every added fish is the standard size, whichever fish it was copied from.
    el.classList.remove('fish-small', 'fish-large')
    el.style.display = 'block'
    water.append(el)
    const f = {
      el, body: el.querySelector('path'), index: fish.length, added: true, born: ++born,
      beat: Math.random() * 6, bend: 0, phase: Math.random() * 6, delay: 0,
      angle: Math.random() * Math.PI * 2, speed: 20 + Math.random() * 6,
      x: pos.x, y: pos.y, active: true, entering: false,
      // A new fish darts off quickly, then eases down to cruising speed.
      dash: motion.matches ? 0 : 1
    }
    fish.push(f)
    school.push(f)
    paint(f, 0)
    if (!motion.matches) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: 'ease-out' })
      rippleAt(pos, 110)
    }
    const staying = () => school.filter(o => !o.leaving)
    while (staying().length > capacity()) {
      const waiting = staying().find(o => !o.active)
      if (waiting) { dropFish(waiting); continue }
      const oldest = staying().filter(o => o !== f).sort((a, b) => (a.born ?? 0) - (b.born ?? 0))[0]
      if (!oldest) break
      if (motion.matches) { dropFish(oldest); continue }
      oldest.leaving = true
      oldest.splash = null
      // Head for the nearer side, a little off the edge.
      oldest.exit = { x: oldest.x < w / 2 ? -120 : w + 120, y: clamp(oldest.y, h * .15, h * .85) }
    }
  }
  function dropFish(f) {
    f.el.remove()
    fish.splice(fish.indexOf(f), 1)
    school.splice(school.indexOf(f), 1)
  }
  listen(root, 'dblclick', e => {
    const pos = point(e)
    if (pos.y > h) return
    // The double-click shouldn't select the copy it lands near.
    if (!copy.some(el => el.contains(e.target))) getSelection()?.removeAllRanges()
    started = true
    addFish(pos)
  })
  // Moving the cursor over the water leaves a light wake: now and then a
  // faint ring spreads from where it passed. Gentle moves barely stir the
  // water; quicker ones leave slightly bigger rings, never a busy trail.
  let wake = null
  listen(root, 'pointermove', e => {
    if (e.pointerType === 'touch') return
    follow(e)
    const at = point(e)
    if (motion.matches || at.y < 0 || at.y > h) return
    if (!wake) { wake = at; return }
    const travelled = Math.hypot(at.x - wake.x, at.y - wake.y)
    const elapsed = at.time - wake.time
    if (travelled < 110 || elapsed < 260) return
    const pace = clamp(travelled / elapsed, 0, 2)
    wake = at
    if (pace < .15) return
    rippleAt(at, 46 + pace * 20, 0, { stroke: 1.5, opacity: .35 + pace * .1, duration: 1500 })
  })
  listen(root, 'pointerleave', () => { pointer = null })
  listen(root, 'click', e => {
    if (motion.matches || e.detail > 1) return
    follow(e)
    const splash = point(e)
    for (const f of school) {
      if (f.active && !f.entering && !f.leaving && inRange(f, splash)) f.splash = splash
    }
    rippleAt(splash)
  })

  const rippleAt = (...args) => ripple(water, ...args)


  function tick(now) {
    const dt = Math.min((now - previous) / 1000, .04)
    previous = now
    const t = now / 1000
    if (started) swimTime += dt
    for (const f of [...school]) {
      if (!started || swimTime < f.delay) continue
      if (!f.active) {
        f.active = true
        f.el.style.display = 'block'
        // Starting fish swim in briskly, then settle to their cruising pace.
        f.rush = 1
      }
      const { x, y, angle, phase } = f
      let vx = Math.cos(angle), vy = Math.sin(angle)
      let boost = 1
      if (f.leaving) {
        // Swim steadily for the exit, unhurried, and go once out of sight.
        const dx = f.exit.x - x, dy = f.exit.y - y
        const d = Math.hypot(dx, dy) || 1
        vx += 3 * dx / d
        vy += 3 * dy / d
        const turn = Math.atan2(vy, vx) - angle + .18 * Math.sin(t * 1.4 + phase)
        const delta = Math.atan2(Math.sin(turn), Math.cos(turn))
        const turnRate = clamp(delta * 2.5, -2.5, 2.5)
        f.angle += turnRate * dt
        const speed = f.speed * .9 * (1 + .2 * Math.sin(t * 3 + phase))
        f.x = x + dt * speed * Math.cos(f.angle)
        f.y = y + dt * speed * Math.sin(f.angle)
        paint(f, dt, speed, turnRate)
        if (f.x < -90 || f.x > w + 90 || f.y < -90 || f.y > h + 90) dropFish(f)
        continue
      }
      function steer(dx, dy, strength) {
        const d = Math.hypot(dx, dy) || 1
        vx += strength * dx / d
        vy += strength * dy / d
      }
      // Loose schooling: match nearby headings, then separate at close range.
      for (const other of school) {
        if (other === f || !other.active || other.leaving || other === f.play?.partner) continue
        const dx = other.x - x, dy = other.y - y
        const d = Math.hypot(dx, dy)
        if (d < 58) steer(dx, dy, -3 * (1 - d / 58))
        else if (d < 190) {
          steer(dx, dy, .18)
          steer(Math.cos(other.angle), Math.sin(other.angle), .22)
        }
      }
      for (const pad of pads) {
        // Fish slip around the pads rather than under them.
        const dx = x - pad.x, dy = y - pad.y
        const d = Math.hypot(dx, dy) || 1
        const proximity = clamp(1 - (d - pad.radius) / 48, 0, 1)
        steer(dx - dy * .55, dy + dx * .55, proximity * 1.5)
      }
      // Flee first, then blend the outward turn into a curved approach.
      const elapsed = f.splash ? (now - f.splash.time) / 1000 : Infinity
      if (elapsed > 3.6) f.splash = null
      const target = elapsed < 1.2 ? f.splash : pointer || f.splash
      const influence = inRange(f, target)
      if (influence > 0) {
        // Gather beside the portrait when the cursor would hide the entire school behind it.
        let tx = target.x
        if (tx > photo.left && tx < photo.right && target.y > photo.top && target.y < photo.bottom) {
          tx = x < (photo.left + photo.right) / 2 ? photo.left - 32 : photo.right + 32
        }
        const dx = tx - x, dy = target.y - y
        const d = Math.hypot(dx, dy)
        const orbit = clamp((80 - d) / 40, 0, 1)
        const arc = clamp((3.6 - elapsed) / 2.4, 0, 1)
        if (elapsed < 1.2 && !f.entering) {
          steer(x - target.x, y - target.y, 6 * influence)
          boost = 1 + 2.5 * influence * (1 - elapsed / 1.2)
        } else {
          steer(dx, dy, influence * (2.6 - 3.5 * orbit))
          steer(-dy, dx, 2.8 * influence * Math.max(orbit, arc))
          boost = 1 + .45 * influence * clamp((d - 100) / 300, 0, 1)
        }
      }
      if (!f.entering) {
        const players = school.filter(o => o.active && !o.entering && !o.leaving)
        const game = tag(f, players, t, at => rippleAt(at, 40, 0, touchRing))
        if (game) {
          steer(game.dx, game.dy, game.strength)
          boost *= game.boost
        }
      }
      // A new fish darts off at up to five times its cruising speed, holds
      // most of that for the first second, and eases back over two seconds.
      if (f.dash > 0) {
        boost *= 1 + 4 * f.dash * f.dash * (3 - 2 * f.dash)
        f.dash = Math.max(0, f.dash - dt / 2)
      }
      if (f.rush > 0) {
        boost *= 1 + 2 * f.rush * f.rush * (3 - 2 * f.rush)
        f.rush = Math.max(0, f.rush - dt / 2.5)
      }
      for (const box of boxes) {
        const dx = x - clamp(x, box.x, box.x + box.w)
        const dy = y - clamp(y, box.y, box.y + box.h)
        steer(dx, dy, 4 * Math.max(0, 1 - Math.hypot(dx, dy)/52))
      }
      // Fish can cross under the portrait to follow the cursor across the pond.
      const edge = n => Math.max(0, 1 - n/42) * 5
      vx += edge(x) - edge(w-x)
      vy += edge(y) - edge(h-y)
      const turn = Math.atan2(vy, vx) - angle + .22 * Math.sin(t * 1.4 + phase)
      const delta = Math.atan2(Math.sin(turn), Math.cos(turn))
      const turnRate = clamp(delta * 4, -3.5, 3.5) * Math.sqrt(boost)
      f.angle += turnRate * dt
      const speed = f.speed * boost * (1 + .23 * Math.sin(t * 3 + phase))
      const distance = dt * speed
      f.x = x + distance * Math.cos(f.angle)
      f.y = y + distance * Math.sin(f.angle)
      if (f.x >= 8 && f.x <= w - 8 && f.y >= 8) f.entering = false
      if (!f.entering) {
        f.x = clamp(f.x, 8, w-8)
        f.y = clamp(f.y, 8, h-8)
      }
      paint(f, dt, speed, turnRate)
    }
    pads.forEach((p) => drawPad(p, t))
    frame = requestAnimationFrame(tick)
  }

  function sync() {
    cancelAnimationFrame(frame)
    if (visible && !motion.matches && !document.hidden) {
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }
  const resize = new ResizeObserver(layout)
  for (const el of [water, portrait, ...copy]) resize.observe(el)
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  layout()
  observer.observe(root)
  listen(motion, 'change', () => {
    layout()
    sync()
  })
  listen(document, 'visibilitychange', sync)
  return () => {
    events.abort()
    resize.disconnect()
    observer.disconnect()
    cancelAnimationFrame(frame)
  }
}

// The rest of the home page is deeper water. One fish lives there, beside
// the sidebar (`home`); it appears the first time the water comes into
// view and stays close to it. Double-clicking somewhere that isn't a link or
// a button adds a visitor: it splashes in, darts off and wanders behind the
// project cards, and after half a minute or so slowly swims out at the
// nearer side. The water holds only a few fish, so when another arrives
// the oldest visitor leaves early.
export function startDeepWater(area, { home } = {}) {
  const water = area.querySelector('.deep-water')
  const template = water.querySelector('svg')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const listen = (el, name, fn) => el.addEventListener(name, fn, { signal: events.signal, passive: true })
  const fish = []
  const capacity = () => w < 600 ? 3 : 4
  const clock = () => performance.now() / 1000
  let w = 0, h = 0, frame = 0, previous = 0, visible = false, settled = false

  function measure() {
    const r = water.getBoundingClientRect()
    if (w && h && r.width && r.height) {
      for (const f of fish) { f.x *= r.width / w; f.y *= r.height / h; drawFish(f) }
    }
    w = r.width
    h = r.height
  }

  // Where the sidebar is now, in the water's coordinates. It's sticky, so
  // this changes as the page scrolls.
  function homeRect() {
    if (!home) return null
    const r = home.getBoundingClientRect(), b = water.getBoundingClientRect()
    if (!r.width) return null
    return { left: r.left - b.left, right: r.right - b.left, top: r.top - b.top, bottom: r.bottom - b.top }
  }

  function add(at, resident = false) {
    const el = template.cloneNode(true)
    el.style.display = 'block'
    water.append(el)
    const f = {
      el, body: el.querySelector('path'), x: at.x, y: at.y, resident,
      angle: Math.random() * Math.PI * 2, speed: 20 + Math.random() * 6,
      beat: Math.random() * 6, bend: 0, phase: Math.random() * 6, drift: Math.random() * 6,
      dash: motion.matches || resident ? 0 : 1,
      leavesAt: resident ? Infinity : clock() + 25 + Math.random() * 15
    }
    fish.push(f)
    drawFish(f)
    if (!motion.matches) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: resident ? 1400 : 700, easing: 'ease-out' })
      if (!resident) ripple(water, at, 110)
    }
    const visitors = fish.filter(o => !o.leaving && !o.resident)
    const extra = fish.filter(o => !o.leaving).length - capacity()
    for (const oldest of visitors.slice(0, Math.max(0, extra))) leave(oldest)
    sync()
  }
  function leave(f) {
    if (motion.matches) { drop(f); return }
    f.leaving = true
    f.exit = { x: f.x < w / 2 ? -120 : w + 120, y: f.y }
  }
  function drop(f) {
    f.el.remove()
    fish.splice(fish.indexOf(f), 1)
  }

  function tick(now) {
    const dt = Math.min((now - previous) / 1000, .04)
    previous = now
    const t = now / 1000
    const nest = homeRect()
    for (const f of [...fish]) {
      if (!f.leaving && clock() > f.leavesAt) leave(f)
      let vx = Math.cos(f.angle), vy = Math.sin(f.angle), game = null
      if (f.leaving) {
        const dx = f.exit.x - f.x, dy = f.exit.y - f.y, d = Math.hypot(dx, dy) || 1
        vx += dx / d * 2
        vy += dy / d * 2
      } else {
        // Turn back from the edges, and give other fish a little room.
        const edge = n => Math.max(0, 1 - n / 90) * 3
        vx += edge(f.x) - edge(w - f.x)
        vy += edge(f.y) - edge(h - f.y)
        for (const o of fish) {
          if (o === f || o === f.play?.partner) continue
          const dx = f.x - o.x, dy = f.y - o.y, d = Math.hypot(dx, dy) || 1
          if (d < 70) { vx += dx / d * (1 - d / 70) * 2; vy += dy / d * (1 - d / 70) * 2 }
        }
        // The resident fish keep to the sidebar's column, and drift after it
        // as it moves down the page.
        if (f.resident && nest) {
          const out = f.x < nest.left ? nest.left - f.x : f.x > nest.right ? nest.right - f.x : 0
          vx += clamp(out / 60, -2.5, 2.5)
          vy += clamp(((nest.top + nest.bottom) / 2 - f.y) / 400, -.6, .6)
        }
        game = tag(f, fish.filter(o => !o.leaving), t, at => ripple(water, at, 40, 0, touchRing))
        if (game) {
          const d = Math.hypot(game.dx, game.dy) || 1
          vx += game.dx / d * game.strength
          vy += game.dy / d * game.strength
        }
      }
      // An unhurried meander, different for each fish.
      const meander = .45 * Math.sin(t * .37 + f.drift) + .25 * Math.sin(t * .91 + f.drift * 2)
      const turn = Math.atan2(vy, vx) - f.angle
      const delta = Math.atan2(Math.sin(turn), Math.cos(turn))
      let boost = game?.boost ?? 1
      if (f.dash > 0) {
        boost *= 1 + 4 * f.dash * f.dash * (3 - 2 * f.dash)
        f.dash = Math.max(0, f.dash - dt / 2)
      }
      const turnRate = (clamp(delta * 3, -2.5, 2.5) + meander) * Math.sqrt(boost)
      f.angle += turnRate * dt
      const speed = f.speed * boost * (1 + .23 * Math.sin(t * 3 + f.phase))
      f.x += dt * speed * Math.cos(f.angle)
      f.y += dt * speed * Math.sin(f.angle)
      if (f.leaving) {
        if (f.x < -90 || f.x > w + 90) { drop(f); continue }
      } else {
        f.x = clamp(f.x, 8, w - 8)
        f.y = clamp(f.y, 8, h - 8)
      }
      drawFish(f, dt, speed, turnRate)
    }
    frame = fish.length ? requestAnimationFrame(tick) : 0
  }

  function sync() {
    cancelAnimationFrame(frame)
    frame = 0
    if (fish.length && visible && !motion.matches && !document.hidden) {
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }

  // A single click on the empty water rings it, like the hero's pond, and
  // startles any fish close by into a quick dart away from it.
  listen(area, 'click', e => {
    if (motion.matches || e.detail > 1) return
    if (e.target.closest('a, button, input, textarea, select, video, label')) return
    const r = water.getBoundingClientRect()
    const at = { x: e.clientX - r.left, y: e.clientY - r.top }
    for (const f of fish) {
      if (f.leaving) continue
      const dx = f.x - at.x, dy = f.y - at.y
      if (Math.hypot(dx, dy) > 160) continue
      f.angle = Math.atan2(dy, dx)
      f.dash = Math.max(f.dash, .6)
    }
    ripple(water, at)
  })
  listen(area, 'dblclick', e => {
    if (e.target.closest('a, button, input, textarea, select, video, label')) return
    const r = water.getBoundingClientRect()
    getSelection()?.removeAllRanges()
    add({ x: e.clientX - r.left, y: e.clientY - r.top })
  })
  const resize = new ResizeObserver(measure)
  resize.observe(water)
  // The resident appears, without a splash, the first time the water comes
  // into view, partway down the sidebar.
  function settle() {
    const nest = homeRect()
    if (settled || !nest || !w || !h) return
    settled = true
    const x = clamp((nest.left + nest.right) / 2, 30, w - 30)
    const top = clamp(nest.top, 0, h), bottom = clamp(Math.min(nest.bottom, nest.top + innerHeight), 0, h)
    add({ x, y: top + (bottom - top) * .45 }, true)
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) settle()
    sync()
  })
  measure()
  observer.observe(water)
  listen(motion, 'change', sync)
  listen(document, 'visibilitychange', sync)
  return () => {
    events.abort()
    resize.disconnect()
    observer.disconnect()
    cancelAnimationFrame(frame)
  }
}
