'use client'

import dynamic from 'next/dynamic'
import type { AssemblyKey } from './assemblies'

const ProcessLab = dynamic(() => import('./process-lab').then((m) => m.ProcessLab), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-[520px] items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white text-sm text-[#475569]"
      aria-hidden
    >
      Loading interactive 3D equipment explorer...
    </div>
  ),
})

export function ProcessLabLazy(props: { id?: string; initial?: AssemblyKey; height?: number; assemblies?: AssemblyKey[] }) {
  return <ProcessLab {...props} />
}
