import React from 'react'
import { useDrama } from '../../context/DramaContext'

// 七步成片的导航栏
const STEPS = [
  { num: 1, label: '项目配置' },
  { num: 2, label: '剧本' },
  { num: 3, label: '智能分集' },
  { num: 4, label: '角色与配音' },
  { num: 5, label: '智能分镜' },
  { num: 6, label: '分镜图' },
  { num: 7, label: '成片' },
]

export default function StepNav() {
  const { currentStep, setCurrentStep } = useDrama()

  return (
    <div className="flex items-center space-x-6">
      {STEPS.map((step) => {
        const isActive = currentStep === step.num
        const isPassed = currentStep > step.num

        return (
          <button
            key={step.num}
            onClick={() => {
              // 允许回退到之前已完成的步骤
              if (step.num <= currentStep) setCurrentStep(step.num)
            }}
            className={`flex items-center space-x-2 text-sm transition-colors ${
              isActive ? 'text-orange-500' :
              isPassed ? 'text-gray-300 hover:text-white' :
              'text-gray-600 cursor-not-allowed'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
              isActive ? 'bg-orange-500 text-white' :
              isPassed ? 'bg-gray-600 text-white' :
              'border border-gray-700 text-gray-600'
            }`}>
              {step.num}
            </span>
            <span>{step.label}</span>
          </button>
        )
      })}
    </div>
  )
}
