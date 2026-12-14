import { memo } from 'react'

interface NavbarBrandProps {
  compact?: boolean
}

export const NavbarBrand = memo(function NavbarBrand({ compact = false }: NavbarBrandProps) {
  return (
    <>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#0c1630] p-1.5 shadow-lg shadow-[#1e40af]/35 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
        <img
          src="/myitsoft-logo.webp"
          alt="MyITSoft"
          width={96}
          height={78}
          className="h-full w-full object-contain"
        />
      </div>
      {!compact && (
        <div className="text-left leading-none">
          <div className="font-display text-sm tracking-tight text-white sm:text-base">
            MyITSoft
          </div>
        </div>
      )}
    </>
  )
})
