import React from 'react'
import { Film, Image as ImageIcon, Trash2, Play } from 'lucide-react'
import { useProjects } from '../context/ProjectsContext'

// 我的项目：展示当前用户的所有 AI 剧项目
// 显示：封面图、项目名、剧种、创建时间、素材数、已消耗椰子、当前进度
// 点击项目 → 回到该项目的当前步骤
export default function MyProjects({ onOpenProject }) {
  const { projects, deleteProject, getProjectCover } = useProjects()

  // 默认封面图
  const defaultCover = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=280&fit=crop'

  // 步骤中文名
  const stepNames = ['', '项目配置', '剧本', '智能分集', '角色与配音', '智能分镜', '分镜图', '成片']

  // 格式化时间 -> yyyy-MM-dd HH:mm:ss
  const fmt = (iso) => {
    if (!iso) return ''
    try {
      const d = new Date(iso)
      const pad = (n) => String(n).padStart(2, '0')
      return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
    } catch { return '' }
  }

  const handleDelete = (e, id) => {
    e.stopPropagation()
    if (confirm('确定要删除该项目吗？此操作不可恢复。')) {
      deleteProject(id)
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">我的项目</h1>
        <div className="text-sm text-gray-400">
          共 <span className="text-orange-500 font-bold">{projects.length}</span> 个项目
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <Film className="w-16 h-16 mb-4 opacity-50" />
          <p className="text-lg mb-2">还没有项目</p>
          <p className="text-sm">回到首页，点击 AI漫剧 / AI真人剧 / AI海外剧 开始创作吧！</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {projects.map((p) => {
            const cover = getProjectCover(p) || defaultCover
            return (
              <div
                key={p.id}
                onClick={() => onOpenProject && onOpenProject(p)}
                className="bg-gray-900 rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-orange-500 transition-all group"
              >
                {/* 封面 */}
                <div className="aspect-video relative overflow-hidden">
                  <img src={cover} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  {/* 剧种徽章 */}
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded">
                    {p.type}
                  </div>
                  {/* 素材数徽章 */}
                  <div className="absolute top-2 right-2 bg-orange-500/90 text-white text-xs px-2 py-1 rounded">
                    {p.assetCount || 0} 个素材
                  </div>
                  {/* 当前步骤徽章 */}
                  <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
                    <Play className="w-3 h-3" />
                    <span>进度: 第{p.currentStep}步 · {stepNames[p.currentStep]}</span>
                  </div>
                  {/* 删除按钮 */}
                  <button
                    onClick={(e) => handleDelete(e, p.id)}
                    className="absolute bottom-2 right-2 w-7 h-7 bg-black/70 hover:bg-red-500 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all"
                    title="删除项目"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 信息区 */}
                <div className="p-3">
                  <div className="text-white font-medium truncate mb-1">{p.name || '未命名项目'}</div>
                  <div className="text-gray-500 text-xs mb-2">{fmt(p.createdAt)}</div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-1 text-gray-400">
                      <ImageIcon className="w-3 h-3" />
                      <span>{p.assetCount || 0} 素材</span>
                    </div>
                    <div className="flex items-center space-x-1 text-orange-400">
                      <span>🪙</span>
                      <span>已耗 {p.coconutsCost || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
