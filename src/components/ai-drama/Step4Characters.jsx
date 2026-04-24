import React, { useState } from 'react'
import { Plus, Edit, ArrowLeftRight, X, Upload, Volume2 } from 'lucide-react'
import { useDrama } from '../../context/DramaContext'

// 步骤4：角色与配音
// 智能生成所有角色的形象和配音，可编辑提示词/上传参考图/新增角色
export default function Step4Characters() {
  const { characters, setCharacters, narrator, setNarrator, setCurrentStep, consume } = useDrama()
  const [editingChar, setEditingChar] = useState(null) // 正在编辑的角色
  const [modalTab, setModalTab] = useState('ai') // select | ai | upload | library

  // 新增角色
  const addCharacter = () => {
    const id = Math.max(0, ...characters.map(c => c.id)) + 1
    const newChar = {
      id, name: `角色${id}`, role: '', desc: '',
      voice: '冷酷哥哥', image: null, public: true
    }
    setCharacters([...characters, newChar])
    setEditingChar(newChar)
    setModalTab('ai')
  }

  // 保存角色编辑
  const saveCharacter = (updated) => {
    setCharacters(characters.map(c => c.id === updated.id ? updated : c))
    setEditingChar(null)
  }

  // 生成角色图像（模拟）
  const generateCharacterImage = (charId) => {
    // 用一些测试图片模拟AI生成
    const testImages = [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop',
    ]
    const char = characters.find(c => c.id === charId)
    const img = testImages[(charId - 1) % testImages.length]
    setCharacters(characters.map(c =>
      c.id === charId ? { ...c, image: img } : c
    ))
    // 消耗 2 椰子，记录角色素材
    consume(2, {
      type: 'character',
      name: char?.name || `角色${charId}`,
      role: char?.role || '',
      image: img,
      desc: char?.desc || ''
    })
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-gray-900/60 rounded-2xl p-6">
          {/* 旁白配音 */}
          <div className="mb-6">
            <div className="text-white font-medium mb-3">旁白配音</div>
            <div className="bg-gray-800/60 rounded-xl p-3 flex items-center justify-between max-w-md">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Volume2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white text-sm">{narrator.name}</div>
                  <div className="text-gray-500 text-xs">{narrator.gender} {narrator.age}</div>
                </div>
              </div>
              <ArrowLeftRight className="w-4 h-4 text-gray-500" />
            </div>
          </div>

          {/* 角色形象 */}
          <div className="flex items-center justify-between mb-3">
            <div className="text-white font-medium">角色形象</div>
            <button
              onClick={addCharacter}
              className="flex items-center space-x-1 px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 text-sm hover:bg-gray-700"
            >
              <Plus className="w-4 h-4" />
              <span>新增角色</span>
            </button>
          </div>

          {/* 角色卡片网格 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {characters.map((char) => (
              <CharCard
                key={char.id}
                char={char}
                onEdit={() => { setEditingChar(char); setModalTab('ai') }}
                onGenerate={() => generateCharacterImage(char.id)}
              />
            ))}
          </div>
        </div>

        {/* 下一步按钮 */}
        <div className="flex justify-center mt-6 pb-6">
          <button
            onClick={() => setCurrentStep(5)}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:shadow-lg hover:shadow-orange-500/50 text-white px-12 py-3 rounded-full font-medium transition-all"
          >
            下一步 智能分镜
          </button>
        </div>
      </div>

      {/* 角色编辑弹窗 */}
      {editingChar && (
        <CharacterEditModal
          char={editingChar}
          tab={modalTab}
          setTab={setModalTab}
          onSave={saveCharacter}
          onClose={() => setEditingChar(null)}
        />
      )}
    </div>
  )
}

// 角色卡片
function CharCard({ char, onEdit, onGenerate }) {
  return (
    <div className="bg-gray-800/50 rounded-xl overflow-hidden">
      {/* 角色图像区 */}
      <div className="aspect-[3/4] bg-gray-900 flex items-center justify-center relative">
        {char.image ? (
          <img src={char.image} alt={char.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center">
            <div className="text-4xl mb-2">🍊</div>
            <button
              onClick={onGenerate}
              className="text-xs text-gray-500 hover:text-orange-500"
            >
              角色形象生成中
            </button>
          </div>
        )}
      </div>

      {/* 信息区 */}
      <div className="p-3">
        <div className="text-white text-sm font-medium mb-0.5">
          {char.name} <span className="text-gray-500 text-xs ml-1">{char.role}</span>
        </div>
        <div className="text-gray-400 text-xs mb-3 line-clamp-3">{char.desc}</div>

        {/* 底部操作 */}
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center space-x-1 text-gray-400 cursor-pointer">
            <input type="checkbox" defaultChecked={char.public} className="accent-orange-500" />
            <span>公开形象</span>
          </label>
          <div className="flex items-center space-x-1 text-gray-400">
            <span>🎤 配音: {char.voice}</span>
            <ArrowLeftRight className="w-3 h-3" />
          </div>
          <button
            onClick={onEdit}
            className="text-gray-300 hover:text-orange-500"
          >
            编辑
          </button>
        </div>
      </div>
    </div>
  )
}

// 角色编辑弹窗
function CharacterEditModal({ char, tab, setTab, onSave, onClose }) {
  const [local, setLocal] = useState({ ...char })

  const tabs = [
    { id: 'select', label: '选择角色形象' },
    { id: 'ai', label: 'AI创建形象' },
    { id: 'upload', label: '上传角色形象' },
    { id: 'library', label: 'seedance2.0形象库' },
  ]

  const styles = [
    '古风写实', '现代写实', '唐代真人写实', '3D现代动漫', '3D游戏仙侠漫',
    '年代复古漫', '日式动漫2.0', '都市韩漫2.0', '未来写实', '2D仙侠古风'
  ]

  const handleGenerate = () => {
    // 模拟生成
    const testImg = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop'
    setLocal({ ...local, image: testImg })
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* 头部 tab */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <div className="flex space-x-6">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`text-sm pb-1 border-b-2 transition-all ${
                  tab === t.id
                    ? 'text-orange-500 border-orange-500'
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 内容 */}
        <div className="flex flex-1 overflow-hidden">
          {/* 左侧：角色预览 */}
          <div className="w-64 p-5 border-r border-gray-800 overflow-y-auto">
            <div className="aspect-[3/4] bg-gray-800 rounded-lg overflow-hidden mb-3">
              {local.image ? (
                <img src={local.image} alt={local.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl">🍊</div>
              )}
            </div>
            <button className="w-full py-2 bg-gray-800 text-gray-300 rounded-lg text-xs hover:bg-gray-700">
              同步到seedance2.0图库
            </button>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-gray-400 text-xs mb-1">角色名</label>
                <input
                  type="text"
                  value={local.name}
                  onChange={(e) => setLocal({ ...local, name: e.target.value })}
                  maxLength={12}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-gray-400 text-xs mb-1">性别</label>
                  <select className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-2 text-white text-sm">
                    <option>男</option><option>女</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-400 text-xs mb-1">年龄</label>
                  <select className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-2 text-white text-sm">
                    <option>青年</option><option>中年</option><option>老年</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-gray-400 text-xs mb-1">配音员</label>
                <div className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded px-3 py-2">
                  <div className="flex items-center space-x-2 text-white text-sm">
                    <Volume2 className="w-4 h-4" />
                    <span>{local.voice}</span>
                  </div>
                  <ArrowLeftRight className="w-4 h-4 text-gray-500" />
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：根据tab显示内容 */}
          <div className="flex-1 p-5 overflow-y-auto">
            {tab === 'ai' && (
              <>
                <div className="mb-4">
                  <label className="block text-white text-sm mb-2">模型选择</label>
                  <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500"></div>
                      <span className="text-white text-sm">即梦 4.0</span>
                    </div>
                    <ArrowLeftRight className="w-4 h-4 text-gray-500" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-white text-sm mb-2">角色风格</label>
                  <div className="grid grid-cols-5 gap-2">
                    {styles.slice(0, 10).map((s, i) => (
                      <div key={s} className="aspect-square rounded-lg overflow-hidden bg-gray-800 cursor-pointer hover:ring-2 hover:ring-orange-500 relative">
                        <img
                          src={`https://picsum.photos/seed/${s}/120/120`}
                          alt={s}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] py-0.5 text-center">
                          {s}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-white text-sm mb-2">角色提示词</label>
                  <textarea
                    value={local.desc}
                    onChange={(e) => setLocal({ ...local, desc: e.target.value })}
                    rows={6}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-gray-300 text-sm focus:outline-none focus:border-orange-500 resize-none"
                  />
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-500 text-xs">{local.desc.length} / 1000</span>
                      <button className="flex items-center space-x-1 text-gray-400 hover:text-white text-xs px-2 py-1 border border-gray-700 rounded">
                        <Upload className="w-3 h-3" />
                        <span>上传参考图</span>
                      </button>
                    </div>
                    <button
                      onClick={handleGenerate}
                      className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm px-4 py-1.5 rounded-full flex items-center space-x-1"
                    >
                      <span>立即生成</span>
                      <span>🪙 2</span>
                    </button>
                  </div>
                </div>

                {/* 生成历史 */}
                <div>
                  <div className="text-white text-sm mb-2">生成历史</div>
                  <div className="flex flex-wrap gap-2">
                    {local.image && (
                      <div className="w-20 h-28 rounded-lg overflow-hidden ring-2 ring-orange-500">
                        <img src={local.image} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {tab === 'upload' && (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="w-64 h-64 border-2 border-dashed border-gray-700 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-orange-500">
                  <Upload className="w-12 h-12 text-gray-500 mb-2" />
                  <span className="text-gray-400 text-sm">点击或拖拽上传角色图片</span>
                </div>
              </div>
            )}

            {tab === 'select' && (
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-orange-500">
                    <img src={`https://picsum.photos/seed/char${i}/200/280`} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}

            {tab === 'library' && (
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-orange-500">
                    <img src={`https://picsum.photos/seed/lib${i}/200/280`} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="px-6 py-4 border-t border-gray-800 flex items-center justify-center space-x-3">
          <label className="flex items-center space-x-2 text-gray-400 text-xs">
            <input type="checkbox" defaultChecked className="accent-orange-500" />
            <span>公开形象，其他用户可在IP形象库浏览到您的角色形象并使用角色形象进行创作</span>
          </label>
          <button
            onClick={() => onSave(local)}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-2 rounded-full text-sm"
          >
            确认使用此形象
          </button>
        </div>
      </div>
    </div>
  )
}
