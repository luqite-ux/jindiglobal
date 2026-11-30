'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  paused: boolean
  zone: 'left' | 'right'
}

const COUNT = 320
const LINES = 5
const SEG = 84

export function JindiHeroFlowCanvas({ paused, zone }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(paused)
  const zoneRef = useRef(zone)
  const renderRef = useRef<() => void>(() => {})

  useEffect(() => {
    pausedRef.current = paused
    zoneRef.current = zone
    renderRef.current()
  }, [paused, zone])

  useEffect(() => {
    const mount = ref.current
    if (!mount) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      if (!document.createElement('canvas').getContext('webgl2')) return
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      return
    }
    renderer.setClearColor(0xffffff, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'
    renderer.domElement.setAttribute('aria-hidden', 'true')

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1)

    const dot = (() => {
      const c = document.createElement('canvas')
      c.width = c.height = 32
      const g = c.getContext('2d')!
      const gr = g.createRadialGradient(16, 16, 0, 16, 16, 15)
      gr.addColorStop(0, 'rgba(255,255,255,1)')
      gr.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = gr
      g.fillRect(0, 0, 32, 32)
      return new THREE.CanvasTexture(c)
    })()

    const pos = new Float32Array(COUNT * 3)
    const col = new Float32Array(COUNT * 3)
    const cobalt = new THREE.Color('#005EB8')
    const azure = new THREE.Color('#0EA5E9')
    const lane = new Float32Array(COUNT)
    const phase = new Float32Array(COUNT)
    const speed = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      lane[i] = Math.floor(Math.random() * LINES)
      phase[i] = Math.random()
      speed[i] = 0.04 + Math.random() * 0.05
      const c = cobalt.clone().lerp(azure, Math.random())
      col.set([c.r, c.g, c.b], i * 3)
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const points = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ size: 4, vertexColors: true, map: dot, transparent: true, opacity: 0.42, depthWrite: false, sizeAttenuation: false, alphaTest: 0.02 }),
    )
    scene.add(points)

    const linePos = new Float32Array(LINES * SEG * 3)
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3))
    const idx: number[] = []
    for (let l = 0; l < LINES; l++) for (let s = 0; s < SEG - 1; s++) idx.push(l * SEG + s, l * SEG + s + 1)
    lineGeo.setIndex(idx)
    const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.16 }))
    scene.add(lines)

    const laneY = (l: number) => -0.94 + (l / (LINES - 1)) * 0.42
    const wave = (x: number, l: number, t: number) => laneY(l) + Math.sin(x * 2.8 + t * 0.65 + l * 0.85) * 0.045 + Math.sin(x * 1.2 - t * 0.35 + l) * 0.03

    const range = () => (zoneRef.current === 'left' ? [-0.98, 0.25] : [-0.25, 0.98])

    const fill = (t: number) => {
      const [x0, x1] = range()
      for (let l = 0; l < LINES; l++) {
        for (let s = 0; s < SEG; s++) {
          const x = x0 + (s / (SEG - 1)) * (x1 - x0)
          const k = (l * SEG + s) * 3
          linePos[k] = x
          linePos[k + 1] = wave(x, l, t)
          linePos[k + 2] = 0
        }
      }
      for (let i = 0; i < COUNT; i++) {
        const u = (phase[i] + t * speed[i]) % 1
        const x = x0 + u * (x1 - x0)
        pos[i * 3] = x
        pos[i * 3 + 1] = wave(x, lane[i], t) + Math.sin(i * 7.3) * 0.015
        pos[i * 3 + 2] = 0
      }
      pGeo.attributes.position.needsUpdate = true
      lineGeo.attributes.position.needsUpdate = true
    }

    let t = 0
    let last = performance.now()
    let raf = 0
    let visible = true

    const resize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      if (w && h) renderer.setSize(w, h, false)
    }
    const draw = () => {
      fill(t)
      renderer.render(scene, camera)
    }
    renderRef.current = draw

    const ro = new ResizeObserver(() => {
      resize()
      draw()
    })
    ro.observe(mount)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(mount)
    resize()
    draw()

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (reduced || pausedRef.current || !visible || document.hidden) return
      t += dt
      draw()
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      pGeo.dispose()
      lineGeo.dispose()
      dot.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={ref} className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
}
