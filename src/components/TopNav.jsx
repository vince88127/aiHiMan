import React from 'react'
import { User, LogOut } from 'lucide-react'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'

export default function TopNav({ onLogin, onLogout }) {
  const { currentUser } = useAuth()

  return (
    <nav className="h-12 bg-[#111214] border-b border-[#25262b] px-4 flex items-center justify-between">
      <Logo size={28} textSize="text-base" />

      <div className="flex items-center space-x-3">
        <button className="h-7 px-3 rounded-full bg-[#202126] border border-[#2f3036] text-xs text-white hover:border-orange-500 transition-colors">
          🔥 OpenClaw
        </button>
        {currentUser ? (
          <>
            <div className="flex items-center space-x-2 bg-[#252513] border border-yellow-500/20 px-3 py-1.5 rounded-full text-yellow-300 text-xs">
              <span>🪙 {currentUser?.coconuts ?? 0}</span>
              <span className="font-semibold">VIP 会员用户</span>
            </div>
            <span className="text-gray-400 text-xs">{currentUser?.username}</span>
            <div className="w-8 h-8 bg-[#2b2c31] border border-[#3a3b42] rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-300" />
            </div>
            <button
              onClick={onLogout}
              className="text-gray-500 hover:text-orange-500 transition-colors flex items-center space-x-1 text-xs"
              title="退出登录"
            >
              <LogOut className="w-4 h-4" />
              <span>退出</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onLogin}
            className="rounded-full bg-orange-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-orange-500"
          >
            登录
          </button>
        )}
      </div>
    </nav>
  )
}
