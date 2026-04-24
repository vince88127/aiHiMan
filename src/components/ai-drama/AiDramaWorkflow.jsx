import React from 'react'
import { ChevronLeft, Bell, User } from 'lucide-react'
import Logo from '../Logo'
import { DramaProvider, useDrama } from '../../context/DramaContext'
import { useAuth } from '../../context/AuthContext'
import StepNav from './StepNav'
import Step1ProjectConfig from './Step1ProjectConfig'
import Step2Script from './Step2Script'
import Step3Episodes from './Step3Episodes'
import Step4Characters from './Step4Characters'
import Step5Storyboard from './Step5Storyboard'
import Step6StoryboardImages from './Step6StoryboardImages'
import Step7FinalVideo from './Step7FinalVideo'

// 内层组件：需要使用 useDrama，必须在 Provider 内
function WorkflowInner({ onExit }) {
  const { currentStep, projectConfig, projectMeta, dramaType } = useDrama()
  const { currentUser, logout } = useAuth()

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <Step1ProjectConfig />
      case 2: return <Step2Script />
      case 3: return <Step3Episodes />
      case 4: return <Step4Characters />
      case 5: return <Step5Storyboard />
      case 6: return <Step6StoryboardImages />
      case 7: return <Step7FinalVideo />
      default: return <Step1ProjectConfig />
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* 顶部栏 */}
      <div className="bg-black border-b border-gray-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onExit}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-2">
            <Logo size={28} textSize="text-base" />
            <span className="text-gray-600">|</span>
            <span className="text-gray-300 text-sm">AI{dramaType}</span>
          </div>
        </div>

        {/* 步骤导航 */}
        <StepNav />

        <div className="flex items-center space-x-3">
          <button className="text-gray-400 hover:text-white text-sm">OpenClaw</button>
          <button className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1.5 rounded-full text-white text-xs">
            <span>🪙 {currentUser?.coconuts ?? 0}</span>
            <span>VIP 会员用户</span>
          </button>
          <Bell className="w-5 h-5 text-gray-400" />
          <span className="text-gray-400 text-sm">{currentUser?.username}</span>
          <button onClick={logout} className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center" title="退出登录">
            <User className="w-4 h-4 text-gray-300" />
          </button>
        </div>
      </div>

      {/* 如果有项目名，显示二级信息栏 */}
      {currentStep > 1 && projectConfig.name && (
        <div className="bg-black border-b border-gray-800 px-6 py-2 flex items-center text-xs text-gray-400">
          <span className="text-white font-medium mr-2">{projectConfig.name}</span>
          <span className="mr-4">✏️</span>
          <span className="mr-4">作品ID: {projectMeta.id || '--'}</span>
          <span>生成时间: {projectMeta.createdAt || '--'}</span>
        </div>
      )}

      {/* 主内容区 */}
      <div className="flex-1 overflow-hidden">
        {renderStep()}
      </div>
    </div>
  )
}

export default function AiDramaWorkflow({ onExit, projectId = null, dramaType = '真人剧' }) {
  return (
    <DramaProvider projectId={projectId} dramaType={dramaType}>
      <WorkflowInner onExit={onExit} />
    </DramaProvider>
  )
}
