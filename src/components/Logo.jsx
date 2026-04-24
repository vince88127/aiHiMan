import React from 'react'

// 海漫工场 Logo - 橙红渐变背景 + 海浪 + "海"字
// size: 图标大小（px）
// withText: 是否在图标旁显示"海漫工场"文字
// textSize: 文字大小类名
export default function Logo({ size = 32, withText = true, textSize = 'text-xl', subtitle = false }) {
  return (
    <div className="flex items-center space-x-2">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        {/* 圆角方形背景 */}
        <rect x="0" y="0" width="40" height="40" rx="10" fill="url(#logoGrad)" />
        {/* 波浪 - 代表"海" */}
        <path
          d="M6 24 Q 12 20, 18 24 T 30 24 T 34 24"
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M6 29 Q 12 25, 18 29 T 30 29 T 34 29"
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* 上方小闪光 - 代表AI创作 */}
        <circle cx="20" cy="13" r="2.5" fill="white" />
        <circle cx="28" cy="10" r="1.2" fill="white" opacity="0.8" />
        <circle cx="12" cy="10" r="1.2" fill="white" opacity="0.8" />
      </svg>
      {withText && (
        <div className="leading-tight">
          <div className={`${textSize} font-bold text-white`}>海漫工场</div>
          {subtitle && <div className="text-[10px] text-orange-500">AI创作平台</div>}
        </div>
      )}
    </div>
  )
}
