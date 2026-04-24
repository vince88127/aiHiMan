import React from 'react'
import HomePage from './HomePage'
import MyProjects from './MyProjects'
import MyAssets from './MyAssets'

export default function MainContent({ currentPage, onOpenDrama, onOpenProject }) {
  return (
    <main className="flex-1 bg-black overflow-y-auto">
      {currentPage === 'home' && <HomePage onOpenDrama={onOpenDrama} />}
      {currentPage === 'myproject' && <MyProjects onOpenProject={onOpenProject} />}
      {currentPage === 'material' && <MyAssets />}
      {currentPage === 'promotion' && (
        <div className="p-8 text-center text-gray-400">
          <p>推广功能开发中...</p>
        </div>
      )}
    </main>
  )
}
