import React from 'react'
import { User, LogOut } from 'lucide-react'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'

export default function TopNav() {
  const { currentUser, logout } = useAuth()

  return (
    <nav className="bg-black border-b border-gray-800 px-6 py-3 flex items-center justify-between">
      <Logo size={36} subtitle={true} />

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 rounded-full text-white text-sm">
          <span>🪙 {currentUser?.coconuts ?? 0}</span>
          <span>VIP 会员中心</span>
        </div>
        <span className="text-gray-400 text-sm">{currentUser?.username}</span>
        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
          <User className="w-5 h-5 text-gray-300" />
        </div>
        <button
          onClick={logout}
          className="text-gray-400 hover:text-orange-500 transition-colors flex items-center space-x-1 text-sm"
          title="退出登录"
        >
          <LogOut className="w-4 h-4" />
          <span>退出</span>
        </button>
      </div>
    </nav>
  )
}
