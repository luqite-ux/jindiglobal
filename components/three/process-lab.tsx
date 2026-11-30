'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buildAssembly, disposeObject, type Assembly, type AssemblyKey } from './assemblies'

const ASSEMBLIES: { key: AssemblyKey; label: string; note: string }[] = [
  { key: 'line', label: '6-Stage Treatment Line', note: 'Drum Screen → Lamella Clarifier → Polymer Dosing → Thickener → Belt Filter Press → Low-Temperature Dryer' },
  { key: 'rds', label: 'RDS / IRDS Drum Screen', note: 'Rotating perforated drum, scraper discharge and filtrate flow lines' },
  { key: 'belt-press', label: 'DNY / DYA Belt Filter Press', note: 'Inclined gravity drainage bed, twin belts and S-curve multi-roller pressing path' },
  { key: 'dryer', label: 'BD Belt Dryer', note: 'Perforated multi-tier belt enclosure with closed-loop heat-recovery air flow' },
]

const PRESETS = [
  { key: 'iso', label: 'Isometric', dir: [1, 0.75, 1] },
  { key: 'side', label: 'Side Elevation', dir: [0, 0.12, 1] },
  { key: 'top', label: 'Top Flow', dir: [0, 1, 0.02] },
] as const

type PresetKey = (typeof PRESETS)[number]['key']

interface Props {
  id?: string
  initial?: AssemblyKey
  height?: number
  assemblies?: AssemblyKey[]
}

export function ProcessLab({ id, initial = 'line', height = 520, assemblies }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [assembly, setAssembly] = useState<AssemblyKey>(initial)
  const [preset, setPreset] = useState<PresetKey>('iso')
  const [playing, setPlaying] = useState(true)
  const [supported, setSupported] = useState(true)

  const playingRef = useRef(true)
  const presetRef = useRef<PresetKey>('iso')
  const assemblyRef = useRef<AssemblyKey>(initial)
  const apiRef = useRef<{ setAssembly: (k: AssemblyKey) => void; setPreset: (k: PresetKey) => void; render: () => void } | null>(null)

  const available = ASSEMBLIES.filter((a) => !assemblies || assemblies.includes(a.key))

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      playingRef.current = false
      setPlaying(false)
    }

    let renderer: THREE.WebGLRenderer
    try {
      const probe = document.createElement('canvas')
      if (!probe.getContext('webgl2')) throw new Error('no webgl2')
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    } catch {
      setSupported(false)
      return
    }
    renderer.setClearColor(0xffffff, 1)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.setAttribute('aria-hidden', 'true')

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xffffff)
    scene.add(new THREE.AmbientLight(0xffffff, 1.1))
    const key = new THREE.DirectionalLight(0xffffff, 1.6)
    key.position.set(6, 10, 8)
    scene.add(key)
    const fill = new THREE.DirectionalLight(0xbfdcf5, 0.8)
    fill.position.set(-8, 4, -6)
    scene.add(fill)

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.enablePan = false

    let current: Assembly | null = null
    let visible = true
    let userMoved = false
    let tween: { from: THREE.Vector3; to: THREE.Vector3; t: number } | null = null
    let simTime = 0
    let last = performance.now()
    let dirty = true
    let raf = 0

    const presetPosition = (k: PresetKey, a: Assembly) => {
      const p = PRESETS.find((x) => x.key === k)!
      const d = new THREE.Vector3(...p.dir).normalize()
      const mult = k === 'iso' ? 1.55 : k === 'side' ? 1.7 : 1.6
      return a.target.clone().add(d.multiplyScalar(a.radius * mult))
    }

    const applyPreset = (k: PresetKey, instant: boolean) => {
      if (!current) return
      const to = presetPosition(k, current)
      controls.target.copy(current.target)
      if (instant) {
        camera.position.copy(to)
        camera.updateProjectionMatrix()
        controls.update()
        tween = null
      } else {
        tween = { from: camera.position.clone(), to, t: 0 }
      }
      dirty = true
    }

    const load = (k: AssemblyKey) => {
      if (current) {
        scene.remove(current.group)
        disposeObject(current.group)
      }
      current = buildAssembly(k)
      scene.add(current.group)
      current.update(simTime, 0)
      controls.minDistance = current.radius * 0.5
      controls.maxDistance = current.radius * 3
      applyPreset(presetRef.current, true)
      renderer.render(scene, camera)
      dirty = false
    }

    const resize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      dirty = true
    }

    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    resize()
    load(initial)

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.01 })
    io.observe(mount)

    controls.addEventListener('start', () => {
      userMoved = true
      tween = null
    })
    controls.addEventListener('change', () => (dirty = true))

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!visible || document.hidden) return
      if (tween && current) {
        tween.t = Math.min(1, tween.t + dt / 0.9)
        const e = 1 - Math.pow(1 - tween.t, 3)
        camera.position.lerpVectors(tween.from, tween.to, e)
        if (tween.t >= 1) tween = null
        dirty = true
      }
      controls.update()
      if (playingRef.current && current) {
        simTime += dt
        current.update(simTime, dt)
        dirty = true
      }
      if (dirty) {
        renderer.render(scene, camera)
        dirty = false
      }
    }
    raf = requestAnimationFrame(tick)

    apiRef.current = {
      setAssembly: (k) => {
        assemblyRef.current = k
        load(k)
      },
      setPreset: (k) => {
        presetRef.current = k
        userMoved = false
        applyPreset(k, false)
      },
      render: () => (dirty = true),
    }
    void userMoved

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      controls.dispose()
      if (current) disposeObject(current.group)
      renderer.dispose()
      renderer.domElement.remove()
      apiRef.current = null
    }
  }, [initial])

  const note = ASSEMBLIES.find((a) => a.key === assembly)?.note

  return (
    <div id={id} className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#E2E8F0] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="3D assemblies" className="flex flex-wrap gap-2">
          {available.map((a) => (
            <button
              key={a.key}
              role="tab"
              aria-selected={assembly === a.key}
              onClick={() => {
                setAssembly(a.key)
                apiRef.current?.setAssembly(a.key)
              }}
              className={cn(
                'whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                assembly === a.key ? 'border-[#005EB8] bg-[#005EB8] text-white' : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#005EB8]',
              )}
            >
              {a.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Camera presets" className="flex gap-1 rounded-full border border-[#E2E8F0] p-1">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                aria-pressed={preset === p.key}
                onClick={() => {
                  setPreset(p.key)
                  apiRef.current?.setPreset(p.key)
                }}
                className={cn(
                  'whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                  preset === p.key ? 'bg-[#0F172A] text-white' : 'text-[#475569] hover:text-[#005EB8]',
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              const next = !playing
              playingRef.current = next
              setPlaying(next)
              apiRef.current?.render()
            }}
            aria-pressed={!playing}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E2E8F0] px-4 py-2 text-sm font-medium text-[#0F172A] hover:border-[#005EB8]"
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>

      <div className="relative bg-white" style={{ height }}>
        <div ref={mountRef} className="absolute inset-0 touch-pan-y" role="img" aria-label={`Interactive 3D model: ${note}`} />
        {!supported && (
          <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-sm text-[#475569]">
            WebGL2 is not available in this browser. The 3D explorer is an optional enhancement; all equipment data remains available below.
          </div>
        )}
        <p className="pointer-events-none absolute bottom-3 left-4 rounded bg-white/90 px-2 py-1 font-mono text-[11px] text-[#475569]">
          Drag to orbit · Scroll to zoom
        </p>
      </div>

      <p className="border-t border-[#E2E8F0] p-4 text-sm text-[#475569]">{note}</p>
    </div>
  )
}
