import React from 'react'
import { Users, User, Smartphone, Monitor, Tablet, ArrowLeftRight } from 'lucide-react'
import { useDrama } from '../../context/DramaContext'

// 步骤1：项目配置
// 输入项目名称、选择项目类型、视频比例、生图模型、视频模型、视频风格
export default function Step1ProjectConfig() {
  const { projectConfig, setProjectConfig, setCurrentStep, createNewProject } = useDrama()

  // 视频比例选项
  const ratios = [
    { id: '16:9', icon: Monitor, label: '16:9' },
    { id: '9:16', icon: Smartphone, label: '9:16' },
    { id: '4:3', icon: Monitor, label: '4:3' },
    { id: '3:4', icon: Tablet, label: '3:4' },
  ]

  // 视频风格选项
  const styles = [
    { id: '古风写实', img: 'https://images.unsplash.com/photo-1578320743020-0bb44cf89f25?w=200&h=200&fit=crop' },
    { id: '现代写实', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop' },
    { id: '唐代真人写实', img: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=200&h=200&fit=crop' },
    { id: '3D现代动漫', img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop' },
    { id: '3D游戏仙侠漫', img: 'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=200&h=200&fit=crop' },
    { id: '年代复古漫', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop' },
  ]

  // 处理开始创作：创建项目并进入下一步
  const handleStart = () => {
    if (!projectConfig.name.trim()) {
      alert('请输入项目名称')
      return
    }
    // 创建项目（会自动持久化到 localStorage）
    createNewProject(projectConfig)
    setCurrentStep(2)
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto p-8">
        <div className="bg-gray-900/60 rounded-2xl p-8 space-y-8">
          {/* 项目名称 */}
          <div>
            <label className="block text-white text-sm mb-2">项目名称</label>
            <div className="relative">
              <input
                type="text"
                maxLength={60}
                value={projectConfig.name}
                onChange={(e) => setProjectConfig({ ...projectConfig, name: e.target.value })}
                placeholder="请输入项目名称"
                className="w-full bg-gray-800/80 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                {projectConfig.name.length} / 60
              </span>
            </div>
          </div>

          {/* 视频比例 */}
          <div>
            <label className="block text-white text-sm mb-3">视频比例</label>
            <div className="grid grid-cols-4 gap-3">
              {ratios.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setProjectConfig({ ...projectConfig, videoRatio: r.id })}
                  className={`flex items-center justify-center space-x-2 py-3 rounded-lg border-2 transition-all ${
                    projectConfig.videoRatio === r.id
                      ? 'border-orange-500 bg-orange-500/10 text-white'
                      : 'border-gray-700 bg-gray-800/50 text-gray-400'
                  }`}
                >
                  <r.icon className="w-5 h-5" />
                  <span>{r.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 创作模式 */}
          <div>
            <label className="block text-white text-sm mb-3">创作模式</label>
            <button className="px-6 py-3 rounded-lg border-2 border-orange-500 bg-orange-500/10 text-white">
              多参生视频
            </button>
          </div>

          {/* 生图模型 & 视频模型 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white text-sm mb-3">生图模型</label>
              <div className="bg-gray-800/80 border border-gray-700 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <span className="text-white text-xs">即</span>
                  </div>
                  <div>
                    <div className="text-white text-sm">{projectConfig.imageModel}</div>
                    <div className="text-gray-500 text-xs">精准指令编辑，高度特征保持</div>
                  </div>
                </div>
                <ArrowLeftRight className="w-4 h-4 text-gray-500" />
              </div>
            </div>
            <div>
              <label className="block text-white text-sm mb-3">视频模型</label>
              <div className="bg-gray-800/80 border border-gray-700 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <span className="text-white text-xs">S</span>
                  </div>
                  <div>
                    <div className="text-white text-sm">{projectConfig.videoModel}</div>
                    <div className="text-gray-500 text-xs">火爆！专业级多模态视频创作模型</div>
                  </div>
                </div>
                <ArrowLeftRight className="w-4 h-4 text-gray-500" />
              </div>
            </div>
          </div>

          {/* 视频风格 */}
          <div>
            <label className="block text-white text-sm mb-3">视频风格</label>
            <div className="grid grid-cols-6 gap-3">
              {styles.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setProjectConfig({ ...projectConfig, videoStyle: s.id })}
                  className={`relative rounded-lg overflow-hidden transition-all ${
                    projectConfig.videoStyle === s.id
                      ? 'ring-2 ring-orange-500'
                      : ''
                  }`}
                >
                  <div className="aspect-square">
                    <img src={s.img} alt={s.id} className="w-full h-full object-cover" />
                  </div>
                  {projectConfig.videoStyle === s.id && (
                    <div className="absolute top-1 right-1 bg-orange-500 rounded-full w-5 h-5 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs py-1 text-center">
                    {s.id}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 开始创作按钮 */}
        <div className="flex justify-center mt-8">
          <button
            onClick={handleStart}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:shadow-lg hover:shadow-orange-500/50 text-white px-16 py-3 rounded-full font-medium transition-all"
          >
            开始创作
          </button>
        </div>
      </div>
    </div>
  )
}
