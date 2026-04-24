import React, { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, X } from 'lucide-react'
import { useDrama } from '../../context/DramaContext'

// 步骤5：智能分镜
// 展示每一集的道具、场景、分镜列表（镜号、画面描述、台词、人物角色锁定）
export default function Step5Storyboard() {
  const {
    episodes, currentEpisode, setCurrentEpisode,
    storyboards, setStoryboards,
    characters,
    projectConfig,
    setCurrentStep,
    consume
  } = useDrama()

  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState({ step: '', percent: 0 })

  // 首次进入时，模拟 AI 为每一集生成分镜
  useEffect(() => {
    if (storyboards.length === 0 && episodes.length > 0) {
      generateStoryboards()
    }
  }, [])

  const generateStoryboards = () => {
    setGenerating(true)
    const steps = ['深度理解原文', '拆分剧本镜头', '智能提取场景', '识别分镜场景', '最终分镜确认']
    let idx = 0
    const runStep = () => {
      if (idx >= steps.length) {
        // 生成 mock 分镜数据
        const boards = episodes.map((ep, epIdx) => ({
          episodeId: ep.id,
          props: [{ id: 1, name: '烟泥', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=200&h=150&fit=crop' }],
          scenes: [
            {
              id: 1,
              name: '场景1',
              title: '伊甸园缘墓大门',
              image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=200&h=150&fit=crop',
              description: '视觉元素：中国古代人写实风格，白昼，室外，藤蔓大门前。空矿"的地面霜看厚实的绿色面板。正前方向交锺缠绕的巨型蔓墨门，左侧矗立着枯萎的古木，右侧是乱石堆。',
              shots: [
                {
                  id: '1-1',
                  desc: '在伊甸园缘墓大门外，参天巨树"盖亚之心"在远方接地而起，诡异绿芒迫天蔽日。@莫辰 半边脸已覆盖树皮，神情癫狂。@林洲 搭着渗血的臆邪，步履蹒跚。',
                  dialogue: '林洲（愤怒）："莫辰！这就是你说的进化？把人变成没灵魂的怪物？"'
                },
                {
                  id: '1-2',
                  desc: '@莫辰 冷笑一声，举起手中的枪口，黑洞洞的枪口稳稳对准了敌跄的 @林洲。',
                  dialogue: '莫辰（生动）："那是新生的洗礼。旧世界的腐朽，没资格看未来的太阳。"'
                },
                {
                  id: '1-3',
                  desc: '@林洲 望向 @莫辰 身后的 @苏晴，眼神带着最后的希望。',
                  dialogue: ''
                },
              ]
            }
          ]
        }))
        setStoryboards(boards)
        // 记录场景和道具素材（不消耗椰子，仅记录）
        boards.forEach(b => {
          b.scenes.forEach(s => {
            consume(0, { type: 'scene', name: s.title, image: s.image, description: s.description })
          })
          b.props.forEach(p => {
            consume(0, { type: 'prop', name: p.name, image: p.image })
          })
        })
        setGenerating(false)
        return
      }
      setProgress({ step: steps[idx], percent: 0 })
      let p = 0
      const timer = setInterval(() => {
        p += Math.floor(Math.random() * 15) + 5
        if (p >= 100) {
          p = 100
          setProgress({ step: steps[idx], percent: 100 })
          clearInterval(timer)
          idx++
          setTimeout(runStep, 200)
        } else {
          setProgress({ step: steps[idx], percent: p })
        }
      }, 80)
    }
    runStep()
  }

  const curBoard = storyboards[currentEpisode]

  // 如果正在生成，显示加载页面
  if (generating) {
    const allSteps = ['深度理解原文', '拆分剧本镜头', '智能提取场景', '识别分镜场景', '最终分镜确认']
    return (
      <div className="h-full flex">
        <EpisodeList />
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="text-6xl mb-6">🍊🍊</div>
          <div className="bg-gray-800 rounded-lg p-5 w-80 space-y-3">
            {allSteps.map((s) => {
              const curIdx = allSteps.indexOf(progress.step)
              const sIdx = allSteps.indexOf(s)
              const isDone = sIdx < curIdx
              const isActive = sIdx === curIdx
              return (
                <div key={s} className="flex justify-between text-sm">
                  <span className={isActive ? 'text-orange-500' : isDone ? 'text-gray-300' : 'text-gray-500'}>
                    {s}
                  </span>
                  <span className={isActive ? 'text-orange-500' : isDone ? 'text-gray-300' : 'text-gray-500'}>
                    {isActive ? `${progress.percent}%` : isDone ? '已完成' : '等待中'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex">
      <EpisodeList />

      {/* 中间内容区 */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="text-white font-medium mb-4">智能分镜</div>

          {curBoard && (
            <>
              {/* 道具 */}
              <div className="flex items-start space-x-6 mb-6">
                <div className="text-gray-400 text-sm mt-3 w-12">道具</div>
                <div className="flex space-x-3 flex-wrap">
                  {curBoard.props.map((p) => (
                    <div key={p.id} className="relative group">
                      <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-800">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-center text-xs text-gray-400 mt-1">{p.name}</div>
                      <button className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button className="w-24 h-24 border-2 border-dashed border-gray-700 rounded-lg flex flex-col items-center justify-center text-gray-500 hover:border-orange-500">
                    <Plus className="w-5 h-5" />
                    <span className="text-xs mt-1">新增道具</span>
                  </button>
                </div>
              </div>

              {/* 场景 */}
              {curBoard.scenes.map((scene) => (
                <div key={scene.id} className="mb-6">
                  <div className="flex items-start space-x-6 mb-4">
                    <div className="text-gray-400 text-sm mt-3 w-12">{scene.name}</div>
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
                        <img src={scene.image} alt={scene.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="text-white text-sm mb-1">{scene.title}</div>
                        <div className="text-gray-400 text-xs leading-relaxed">{scene.description}</div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <IconBtn icon={Edit} />
                        <IconBtn icon={Plus} />
                        <IconBtn icon={Trash2} />
                      </div>
                    </div>
                  </div>

                  {/* 分镜列表 */}
                  {scene.shots.map((shot) => (
                    <div key={shot.id} className="bg-gray-900/60 rounded-lg p-4 mb-3 ml-16">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-orange-500 text-sm">分镜 {shot.id}</span>
                          </div>
                          <div className="text-gray-300 text-sm mb-2 leading-relaxed">
                            <span className="text-gray-500">画面描述：</span>
                            {renderWithMentions(shot.desc, characters)}
                          </div>
                          {shot.dialogue && (
                            <div className="text-gray-300 text-sm leading-relaxed">
                              <span className="text-gray-500">分镜台词：</span>
                              {renderWithMentions(shot.dialogue, characters)}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-1 ml-3">
                          <IconBtn icon={Edit} />
                          <IconBtn icon={Plus} />
                          <IconBtn icon={Trash2} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </>
          )}
        </div>

        {/* 底部操作栏 */}
        <div className="p-4 border-t border-gray-800 flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <span>视频模型</span>
              <div className="bg-gray-800 border border-gray-700 rounded px-3 py-1 flex items-center space-x-1">
                <span className="text-white">🟠 {projectConfig.videoModel}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span>比例</span>
              <div className="bg-gray-800 border border-gray-700 rounded px-3 py-1 text-white">
                {projectConfig.videoRatio}
              </div>
            </div>
            <div>
              <span>分镜数量：</span>
              <span className="text-white">{curBoard?.scenes.reduce((a, s) => a + s.shots.length, 0) || 0}</span>
            </div>
          </div>
          <button
            onClick={() => setCurrentStep(6)}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-10 py-2.5 rounded-full font-medium"
          >
            下一步 生成分镜视频
          </button>
        </div>
      </div>
    </div>
  )
}

// 剧集列表（左侧）
function EpisodeList() {
  const { episodes, currentEpisode, setCurrentEpisode } = useDrama()
  return (
    <div className="w-32 bg-black border-r border-gray-800 p-3 flex flex-col">
      <div className="text-white text-sm font-bold mb-3 px-1">剧集</div>
      <div className="flex-1 overflow-y-auto space-y-1">
        {episodes.map((ep, idx) => (
          <button
            key={ep.id}
            onClick={() => setCurrentEpisode(idx)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
              currentEpisode === idx
                ? 'bg-orange-500 text-white'
                : 'bg-gray-900 text-gray-300 hover:bg-gray-800'
            }`}
          >
            {ep.title}
          </button>
        ))}
      </div>
      <button className="mt-2 w-full flex items-center justify-center py-1.5 text-gray-400 text-xs border border-dashed border-gray-700 rounded-lg">
        <Plus className="w-3 h-3 mr-1" />
        增加剧集
      </button>
    </div>
  )
}

// 将文本中的 @角色名 高亮显示
function renderWithMentions(text, characters) {
  if (!text) return null
  const names = characters.map(c => c.name)
  const parts = []
  let remaining = text
  let key = 0
  while (remaining.length > 0) {
    let found = false
    for (const name of names) {
      const mention = '@' + name
      const idx = remaining.indexOf(mention)
      if (idx !== -1) {
        if (idx > 0) parts.push(<span key={key++}>{remaining.slice(0, idx)}</span>)
        parts.push(<span key={key++} className="text-orange-500 bg-orange-500/10 px-1 rounded">@{name}</span>)
        remaining = remaining.slice(idx + mention.length)
        found = true
        break
      }
    }
    if (!found) {
      parts.push(<span key={key++}>{remaining}</span>)
      break
    }
  }
  return parts
}

function IconBtn({ icon: Icon }) {
  return (
    <button className="w-7 h-7 bg-gray-800 hover:bg-gray-700 rounded flex items-center justify-center text-gray-400 hover:text-white">
      <Icon className="w-3.5 h-3.5" />
    </button>
  )
}
