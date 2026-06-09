import { Lock, Phone, User } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Step = {
  id: number
  label: string
  icon: LucideIcon
}

const steps: Step[] = [
  { id: 1, label: 'Personal', icon: User },
  { id: 2, label: 'Security', icon: Lock },
  { id: 3, label: 'Contact', icon: Phone },
]

type StepIndicatorProps = {
  currentStep: number
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="mb-8 flex w-full max-w-[420px] items-start justify-between px-2">
      {steps.map((step, index) => {
        const isActive = currentStep === step.id
        const isCompleted = currentStep > step.id
        const isHighlighted = isActive || isCompleted

        return (
          <div key={step.id} className="flex flex-1 flex-col items-center">
            <div className="flex w-full items-center">
              {index > 0 && (
                <div
                  className={`h-px flex-1 ${
                    isCompleted || isActive
                      ? 'bg-gradient-to-r from-[#e07a5f]/40 to-[#d946ef]/40'
                      : 'bg-white/[0.08]'
                  }`}
                />
              )}
              <div
                className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  isHighlighted
                    ? 'step-icon-active shadow-[0_0_20px_rgba(224,122,95,0.35)]'
                    : 'border border-white/[0.1] bg-[#1a1d24]'
                }`}
              >
                <step.icon
                  className={`h-5 w-5 ${
                    isHighlighted ? 'text-white' : 'text-[#484f58]'
                  }`}
                />
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-px flex-1 ${
                    isCompleted
                      ? 'bg-gradient-to-r from-[#d946ef]/40 to-white/[0.08]'
                      : 'bg-white/[0.08]'
                  }`}
                />
              )}
            </div>
            <span
              className={`mt-2.5 text-xs font-medium ${
                isActive
                  ? 'text-[#2dd4bf] drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]'
                  : 'text-[#484f58]'
              }`}
            >
              {step.label}
            </span>
            {isActive && (
              <div className="mt-1 h-0.5 w-8 rounded-full bg-[#2dd4bf] shadow-[0_0_8px_rgba(45,212,191,0.6)]" />
            )}
          </div>
        )
      })}
    </div>
  )
}
