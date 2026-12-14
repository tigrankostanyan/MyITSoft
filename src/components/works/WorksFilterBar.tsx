import { memo } from 'react'
import type { WorkCategory } from '~/data/works'

export type WorksFilterValue = 'all' | WorkCategory

interface WorksFilterOption {
  value: WorksFilterValue
  label: string
  count: number
}

interface WorksFilterBarProps {
  options: WorksFilterOption[]
  active: WorksFilterValue
  onChange: (next: WorksFilterValue) => void
}

export const WorksFilterBar = memo(function WorksFilterBar({
  options,
  active,
  onChange,
}: WorksFilterBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Project categories"
      className="flex flex-wrap items-center gap-1.5 sm:gap-2"
    >
      {options.map((opt) => {
        const isActive = opt.value === active
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.value)}
            className={`group relative inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold tracking-[0.06em] uppercase transition-all duration-300 sm:px-4 sm:py-2 cursor-pointer ${
              isActive
                ? 'border-white/30 bg-white text-[#060b18] shadow-[0_8px_28px_-6px_rgba(255,255,255,0.45)]'
                : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:bg-white/[0.07] hover:text-white'
            }`}
          >
            <span>{opt.label}</span>
            <span
              className={`text-[10px] tabular-nums ${
                isActive ? 'text-[#060b18]/65' : 'text-white/35 group-hover:text-white/65'
              }`}
            >
              {String(opt.count).padStart(2, '0')}
            </span>
          </button>
        )
      })}
    </div>
  )
})
