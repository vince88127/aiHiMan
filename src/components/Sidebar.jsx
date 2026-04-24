import React from 'react'
import { Home, Film, FileText, Folder, Star, Zap, Settings, Sparkles } from 'lucide-react'

export default function Sidebar({ currentPage, setCurrentPage }) {
  const menuItems = [
    { id: 'home', icon: Home, label: '首页', section: 'main' },
    { id: 'myproject', icon: Star, label: '我的项目', section: 'resource' },
    { id: 'material', icon: Folder, label: '我的素材', section: 'resource' },
    { id: 'promotion', icon: Zap, label: '推广', section: 'promotion' },
  ]

  return (
    <aside className="w-64 bg-black border-r border-gray-800 min-h-screen pt-4">
      <div className="space-y-1 px-3">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              currentPage === item.id
                ? 'bg-gradient-to-r from-orange-500/20 to-red-500/20 text-white border-l-2 border-orange-500'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 px-3">
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-4 text-center">
          <Sparkles className="w-8 h-8 text-white mx-auto mb-2" />
          <div className="text-white font-bold mb-1">海漫工场</div>
          <div className="text-white/80 text-xs mb-3">本平台由海漫提供AI能力</div>
          <button className="w-full bg-white/20 hover:bg-white/30 text-white text-xs py-2 rounded-lg transition-all">
            海漫AI教程
          </button>
        </div>
      </div>

      <div className="mt-6 px-3 space-y-2">
        <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white text-sm">
          <Settings className="w-5 h-5" />
          <span>联系客服</span>
        </button>
      </div>
    </aside>
  )
}
