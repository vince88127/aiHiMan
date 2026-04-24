import React, { useState } from 'react'
import { Plus, Upload, Download, Play, Volume2 } from 'lucide-react'
import { useDrama } from '../../context/DramaContext'

// 步骤6：分镜图生成
// 每个分镜的：场景、道具、角色、音色、以及生成视频
export default function Step6StoryboardImages() {
  const {
    episodes, currentEpisode, setCurrentEpisode,
    storyboards, characters,
    projectConfig,
    shotVideos, setShotVideos,
    setCurrentStep,
    consume
  } = useDrama()

  const curBoard = storyboards[currentEpisode]
  // 当前选中的分镜（所有场景里所有分镜铺平）
  const allShots = curBoard ? curBoard.scenes.flatMap(s => s.shots) : []
  const [currentShotIdx, setCurrentShotIdx] = useState(0)
  const curShot = allShots[currentShotIdx]

  const [generating, setGenerating] = useState(false)
  const [prompt, setPrompt] = useState('')

  // 基础硬性要求及画面全景无任何文字（参考截图中的提示词格式）
  const defaultPrompt = curShot ? buildDefaultPrompt(curShot, characters) : ''
  React.useEffect(() => { setPrompt(defaultPrompt) }, [currentShotIdx, currentEpisode])

  // 生成分镜视频（模拟）
  const handleGenerate = () => {
    if (!curShot) return
    setGenerating(true)
    setTimeout(() => {
      const mockVideos = [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1578320743020-0bb44cf89f25?w=400&h=600&fit=crop',
      ]
      const newImg = mockVideos[Math.floor(Math.random() * mockVideos.length)]
      const key = `${currentEpisode}-${curShot.id}`
      const existing = shotVideos[key] || { current: null, history: [] }
      setShotVideos({
        ...shotVideos,
        [key]: {
          current: newImg,
          history: [...existing.history, newImg]
        }
      })
      // 消耗 77 椰子，记录分镜视频素材
      consume(77, {
        type: 'shot',
        episode: currentEpisode + 1,
        shotId: curShot.id,
        image: newImg,
        desc: curShot.desc
      })
      setGenerating(false)
    }, 1500)
  }

  // 从历史素材选择
  const selectFromHistory = (img) => {
    const key = `${currentEpisode}-${curShot.id}`
    const existing = shotVideos[key]
    if (existing) {
      setShotVideos({
        ...shotVideos,
        [key]: { ...existing, current: img }
      })
    }
  }

  const curVideo = curShot ? shotVideos[`${currentEpisode}-${curShot.id}`] : null

  return (
    <div className="h-full flex">
      {/* 左侧剧集 */}
      <div className="w-24 bg-black border-r border-gray-800 p-2 flex flex-col">
        <div className="text-white text-xs font-bold mb-2 text-center">剧集</div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {episodes.map((ep, idx) => (
            <button
              key={ep.id}
              onClick={() => { setCurrentEpisode(idx); setCurrentShotIdx(0) }}
              className={`w-full text-left px-2 py-1.5 rounded text-xs ${
                currentEpisode === idx ? 'bg-orange-500 text-white' : 'bg-gray-900 text-gray-300'
              }`}
            >
              {ep.title}
            </button>
          ))}
        </div>
      </div>

      {/* 中间区域：视频预览 + 分镜列表 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 视频预览区 */}
        <div className="flex-1 bg-black flex items-center justify-center p-6 relative">
          {curVideo?.current ? (
            <div className="aspect-[9/16] h-full max-h-[500px] rounded-lg overflow-hidden relative group">
              <img src={curVideo.current} alt="preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all">
                <Play className="w-16 h-16 text-white opacity-0 group-hover:opacity-100" />
              </div>
              <div className="absolute top-2 right-2 text-white/60 text-xs bg-black/40 px-2 py-0.5 rounded">AI制作</div>
            </div>
          ) : (
            <div className="aspect-[9/16] h-full max-h-[500px] bg-gray-900 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-5xl mb-3">🎬</div>
                <div className="text-sm">暂无视频，点击"生成视频"开始创作</div>
              </div>
            </div>
          )}

          {/* 右上角按钮 */}
          <div className="absolute top-6 right-6 flex flex-col space-y-2">
            <button className="bg-gray-800/80 backdrop-blur text-white text-xs px-3 py-1.5 rounded">HD 超清分辨率</button>
            <button className="bg-gray-800/80 backdrop-blur text-white text-xs px-3 py-1.5 rounded">📷 截图分镜</button>
          </div>

          {/* 台词框 */}
          {curShot?.dialogue && (
            <div className="absolute bottom-6 left-6 right-6 bg-gray-800/80 backdrop-blur rounded-lg p-3 flex items-center justify-between">
              <div className="text-white text-sm">
                <span className="text-orange-500 mr-2">{extractSpeaker(curShot.dialogue)}：</span>
                <span>{extractContent(curShot.dialogue)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-1 bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded text-white text-xs">
                  <Volume2 className="w-3 h-3" />
                  <span>台词与配音</span>
                </button>
                <button className="bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded text-white text-xs">添加音效</button>
              </div>
            </div>
          )}
        </div>

        {/* 底部：全部分镜缩略图列表 */}
        <div className="bg-black border-t border-gray-800 p-3">
          <div className="flex items-center justify-between mb-2 text-xs">
            <div className="flex items-center space-x-3">
              <span className="text-gray-400">全部分镜（数量：{allShots.length}）</span>
              <button className="text-gray-500">⏱️ 00:00 / 01:32</button>
            </div>
            <button className="text-gray-400 hover:text-white">📹 批量转视频</button>
          </div>
          <div className="flex space-x-2 overflow-x-auto pb-1">
            {allShots.map((shot, idx) => {
              const key = `${currentEpisode}-${shot.id}`
              const video = shotVideos[key]
              return (
                <button
                  key={shot.id}
                  onClick={() => setCurrentShotIdx(idx)}
                  className={`flex-shrink-0 w-32 rounded overflow-hidden border-2 transition-all ${
                    currentShotIdx === idx ? 'border-orange-500' : 'border-transparent hover:border-gray-600'
                  }`}
                >
                  <div className="aspect-video bg-gray-800 relative">
                    {video?.current ? (
                      <img src={video.current} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs">
                        暂无视频
                      </div>
                    )}
                    <div className="absolute top-1 left-1 bg-black/60 text-white text-[10px] px-1 rounded">
                      分镜{idx + 1}
                    </div>
                    <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[10px] px-1 rounded">
                      {(5 + idx * 0.5).toFixed(1)}s
                    </div>
                  </div>
                </button>
              )
            })}
            <button className="flex-shrink-0 w-32 aspect-video border-2 border-dashed border-gray-700 rounded flex flex-col items-center justify-center text-gray-500 hover:border-orange-500">
              <Plus className="w-5 h-5" />
              <span className="text-xs mt-1">继续空白分镜</span>
            </button>
          </div>
        </div>
      </div>

      {/* 右侧：分镜配置 - 更紧凑 */}
      <div className="w-[340px] bg-black border-l border-gray-800 flex flex-col relative">
        {/* 顶部导出 / 下一步成片按钮 */}
        <div className="flex items-center justify-end space-x-2 p-3 border-b border-gray-800">
          <button className="bg-gray-800 border border-gray-700 text-white text-xs px-3 py-1.5 rounded">
            导出
          </button>
          <button
            onClick={() => setCurrentStep(7)}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-3 py-1.5 rounded"
          >
            下一步成片
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-white font-medium">
              分镜 {currentShotIdx + 1}
              <span className="text-gray-500 text-xs ml-2">多参生视频</span>
            </div>
          </div>

          {/* 素材选择区：场景、道具、角色、音色 */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {/* 场景 */}
            <div className="text-center">
              <div className="text-gray-400 text-xs mb-1">场景</div>
              <div className="aspect-square bg-gray-800 rounded overflow-hidden mb-1">
                <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=100&h=100&fit=crop" alt="" className="w-full h-full object-cover" />
              </div>
              <button className="text-gray-500 text-[10px] flex items-center justify-center w-full">
                <Plus className="w-3 h-3 mr-0.5" />添加场景
              </button>
            </div>
            {/* 道具 */}
            <div className="text-center">
              <div className="text-gray-400 text-xs mb-1">道具</div>
              <div className="aspect-square bg-gray-800 rounded flex items-center justify-center text-gray-600">
                <Plus className="w-5 h-5" />
              </div>
              <div className="text-gray-500 text-[10px] mt-1">添加道具</div>
            </div>
            {/* 角色 */}
            <div className="text-center">
              <div className="text-gray-400 text-xs mb-1">角色</div>
              <div className="grid grid-cols-2 gap-0.5">
                {characters.slice(0, 2).map((c) => (
                  <div key={c.id} className="aspect-square bg-gray-800 rounded overflow-hidden">
                    {c.image ? (
                      <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs">🍊</div>
                    )}
                  </div>
                ))}
              </div>
              <button className="text-gray-500 text-[10px] mt-1">选加角色</button>
            </div>
            {/* 音色 */}
            <div className="text-center">
              <div className="text-gray-400 text-xs mb-1">音色</div>
              <div className="aspect-square bg-gradient-to-br from-cyan-500 to-blue-600 rounded flex items-center justify-center">
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <div className="text-[10px] text-white mt-1">音色1</div>
              <button className="text-gray-500 text-[10px]">选加音色</button>
            </div>
          </div>

          {/* 提示词编辑 */}
          <div className="mb-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={14}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-gray-300 text-xs leading-relaxed focus:outline-none focus:border-orange-500 resize-none"
            />
          </div>

          {/* 分镜历史素材 */}
          {curVideo?.history && curVideo.history.length > 0 && (
            <div>
              <div className="text-white text-sm mb-2">分镜历史素材</div>
              <div className="grid grid-cols-3 gap-2">
                {curVideo.history.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => selectFromHistory(img)}
                    className={`aspect-[9/16] rounded overflow-hidden border-2 transition-all ${
                      curVideo.current === img ? 'border-orange-500' : 'border-transparent hover:border-gray-600'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <div className="text-xs text-gray-400 mt-1">{(7 + i * 0.5).toFixed(1)}s 720p</div>
                  </button>
                ))}
                <button className="aspect-[9/16] border-2 border-dashed border-gray-700 rounded flex flex-col items-center justify-center text-gray-500 hover:border-orange-500">
                  <Plus className="w-5 h-5" />
                  <span className="text-[10px] mt-1">上传素材</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 右侧底部按钮栏 */}
        <div className="p-4 border-t border-gray-800 space-y-2">
          <div className="flex items-center space-x-2 text-xs">
            <select className="bg-gray-800 border border-gray-700 rounded px-2 py-1.5 text-white flex-1">
              <option>{projectConfig.videoModel}-720p</option>
              <option>Wan 2.7-720p</option>
            </select>
            <select className="bg-gray-800 border border-gray-700 rounded px-2 py-1.5 text-white">
              <option>自动匹配时长</option>
            </select>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="bg-gray-800 border border-gray-700 rounded px-2 py-1.5 text-white flex-1 text-center">
              {projectConfig.videoRatio}
            </div>
            <label className="flex items-center space-x-1 text-gray-400 cursor-pointer">
              <input type="checkbox" className="accent-orange-500" />
              <span>音画同出</span>
            </label>
          </div>
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2.5 rounded-full font-medium flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{generating ? '生成中...' : '生成视频'}</span>
            <span>🪙 77</span>
          </button>
        </div>

      </div>
    </div>
  )
}

// 构造默认提示词
function buildDefaultPrompt(shot, characters) {
  return `基础硬性要求：画面全景无任何字符、无天字字叠加、无水印、无logo、无额外文字标识、纯画面+音效呈现，把拍一切文字元素，严禁添加背景音乐。
画面风格：真人写实质感，8K 超高清，电影级光影自然柔和
生成一个由以下 3 个分镜组成的视频：

【画面】
分镜 1: 0s~3s
镜头：全景，摇，正拍镜头，平视
画面：${shot.desc}

分镜 2: 3s~5s
镜头：近景，固定，正拍镜头，平视
画面：${shot.dialogue || shot.desc}
${shot.dialogue ? `背景是覆盖着前粘的地流。\n硬切拍接` : ''}

分镜 3: 5s~7s
镜头：特写，推，正拍镜头，平视
画面：继续描述下一个场景的细节与人物动作...`
}

function extractSpeaker(dialogue) {
  const m = dialogue.match(/^([^（(:：]+)/)
  return m ? m[1].trim() : ''
}

function extractContent(dialogue) {
  const m = dialogue.match(/[:：]\s*["""]?(.+?)["""]?$/)
  return m ? m[1] : dialogue
}
