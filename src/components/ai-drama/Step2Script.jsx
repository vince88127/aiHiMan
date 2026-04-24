import React, { useState } from 'react'
import { Upload, BookOpen, Sparkles } from 'lucide-react'
import { useDrama } from '../../context/DramaContext'

// 步骤2：剧本输入
// 可以输入剧本或者小说，然后改写剧本（消耗25个椰子）
export default function Step2Script() {
  const { script, setScript, setCurrentStep, setEpisodes, consume } = useDrama()
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [progressStep, setProgressStep] = useState('')

  // 生成剧本 - 模拟进度条（提取核心世界观、分析角色眼光、提取小说大纲、智能改写剧本）
  const handleGenerate = () => {
    if (!script.content.trim()) {
      alert('请先输入小说或剧本内容')
      return
    }
    setGenerating(true)
    const steps = ['提取核心世界观', '分析角色眼光', '提取小说大纲', '智能改写剧本']
    let idx = 0

    const runStep = () => {
      if (idx >= steps.length) {
        // 全部完成，进入下一步
        const eps = Array.from({ length: script.episodes > 10 ? 10 : script.episodes }, (_, i) => ({
          id: i + 1,
          title: `第${i + 1}集`,
          content: generateMockEpisodeContent(i + 1)
        }))
        setEpisodes(eps)
        // 消耗 25 椰子，添加剧本素材记录
        consume(25, {
          type: 'script',
          title: '剧本',
          content: script.content.slice(0, 500),
          totalChars: script.content.length,
          episodes: eps.length
        })
        setGenerating(false)
        setCurrentStep(3)
        return
      }
      setProgressStep(steps[idx])
      setProgress(0)
      // 用 interval 让百分比快速变化
      let p = 0
      const timer = setInterval(() => {
        p += Math.floor(Math.random() * 15) + 5 // 每次随机 +5~+20
        if (p >= 100) {
          p = 100
          setProgress(100)
          clearInterval(timer)
          idx++
          setTimeout(runStep, 200)
        } else {
          setProgress(p)
        }
      }, 80) // 每 80ms 更新一次，快速变化
    }
    runStep()
  }

  // 生成 mock 剧本内容
  const generateMockEpisodeContent = (n) => {
    return `【场景1】白昼 - 外景 - 伊甸园缘墓大门\n人物：林洲、莫辰、苏晴\n△ 参天巨树"盖亚之心"在远方接地而起，诡异绿芒遮天蔽日。莫辰半边脸已覆盖树皮，神情癫狂。林洲搭着渗血的臆邪，步履蹒跚。\n林洲：（嘶吼愤怒）"莫辰！这就是你说的进化？把人变成没灵魂的怪物？"\n莫辰：（冷笑，举枪对准林洲）"那是新生的洗礼。旧世界的腐朽，没资格看未来的太阳。"\n△ 林洲望向莫辰身后的苏晴，眼神带着最后的希望。`
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-5xl mx-auto p-8">
        {/* 上方 tab 切换 */}
        <div className="flex justify-center mb-6">
          <div className="bg-gray-900/60 rounded-full p-1 flex">
            <button
              onClick={() => setScript({ ...script, mode: 'script' })}
              className={`px-8 py-2 rounded-full text-sm transition-all ${
                script.mode === 'script'
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400'
              }`}
            >
              剧本 <span className="text-xs ml-1">场景+对话+旁白，AI智能地作成分镜</span>
            </button>
            <button
              onClick={() => setScript({ ...script, mode: 'novel' })}
              className={`px-8 py-2 rounded-full text-sm transition-all ${
                script.mode === 'novel'
                  ? 'bg-orange-500/20 text-orange-400 border border-orange-500'
                  : 'text-gray-400'
              }`}
            >
              小说 <span className="text-xs ml-1">AI根据小说智能改写为以剧本在形创作智能分集</span>
            </button>
          </div>
        </div>

        {/* 内容区 */}
        <div className="bg-gray-900/60 rounded-2xl p-6">
          {generating ? (
            // 生成进度展示
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-6xl mb-4">🍊🍊</div>
              <p className="text-white mb-6">剧本正在生成中，请稍等片刻......</p>
              <div className="bg-gray-800 rounded-lg p-4 w-80 space-y-3">
                {(() => {
                  const allSteps = ['提取核心世界观', '分析角色眼光', '提取小说大纲', '智能改写剧本']
                  const curIdx = allSteps.indexOf(progressStep)
                  return allSteps.map((s, i) => {
                    const isActive = i === curIdx
                    const isDone = i < curIdx
                    return (
                      <div key={s} className="flex justify-between items-center">
                        <span className={`text-sm ${isActive ? 'text-orange-500' : isDone ? 'text-gray-300' : 'text-gray-500'}`}>
                          {s}
                        </span>
                        <span className={`text-sm ${isActive ? 'text-orange-500' : isDone ? 'text-gray-300' : 'text-gray-500'}`}>
                          {isActive ? `${progress}%` : isDone ? '已完成' : '等待中'}
                        </span>
                      </div>
                    )
                  })
                })()}
              </div>
            </div>
          ) : (
            <>
              <textarea
                value={script.content}
                onChange={(e) => setScript({ ...script, content: e.target.value })}
                placeholder={script.mode === 'novel'
                  ? '请输入小说内容，AI将自动改写为剧本...\n\n示例：\n第一章 荒野独行\n我醒来时，世界是绿色的...'
                  : '请输入剧本内容...'
                }
                maxLength={30000}
                className="w-full h-96 bg-transparent text-gray-300 placeholder-gray-600 focus:outline-none resize-none text-sm leading-relaxed"
              />

              {/* 底部操作栏 */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-800">
                <div className="flex items-center space-x-3">
                  <button className="flex items-center space-x-1 text-gray-400 hover:text-white text-sm px-3 py-1.5 rounded-lg border border-gray-700">
                    <Upload className="w-4 h-4" />
                    <span>上传小说</span>
                  </button>
                  <button className="flex items-center space-x-1 text-gray-400 hover:text-white text-sm px-3 py-1.5 rounded-lg border border-gray-700">
                    <BookOpen className="w-4 h-4" />
                    <span>🍊 爆款小说库</span>
                  </button>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gray-500 text-xs">{script.content.length} / 30000</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400 text-sm">输入集数</span>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={script.episodes}
                      onChange={(e) => setScript({ ...script, episodes: parseInt(e.target.value) || 1 })}
                      className="w-16 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-white text-sm"
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* 下一步按钮 */}
        {!generating && (
          <div className="flex justify-center mt-6">
            <button
              onClick={handleGenerate}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:shadow-lg hover:shadow-orange-500/50 text-white px-12 py-3 rounded-full font-medium transition-all flex items-center space-x-2"
            >
              <span>下一步 改写剧本</span>
              <span>🪙 25</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
