'use client'

import dynamic from 'next/dynamic'
import type { AssemblyKey } from './assemblies'

const ProcessLab = dynamic(() => import('./process-lab').then((m) => m.ProcessLab), {
  ssr: false,
  loading: () => <div className="h-[520px] rounded-2xl border border-[#E2E8F0] bg-white" aria-hidden />,
})

export function ProcessLabLazy(props: { id?: string; initial?: AssemblyKey; height?: number; assemblies?: AssemblyKey[] }) {
  return <ProcessLab {...props} />
}
