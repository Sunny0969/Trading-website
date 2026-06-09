import type { LucideIcon } from 'lucide-react'

type GradientIconButtonProps = {
  icon: LucideIcon
  label: string
  onClick?: () => void
}

export default function GradientIconButton({
  icon: Icon,
  label,
  onClick,
}: GradientIconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="gradient-icon-btn flex h-11 w-11 items-center justify-center rounded-xl transition-opacity hover:opacity-90"
      aria-label={label}
    >
      <Icon className="h-[18px] w-[18px] text-[#00d1ff]" strokeWidth={2} />
    </button>
  )
}
