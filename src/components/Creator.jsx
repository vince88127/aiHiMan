import React, { useState } from 'react'
import { Sparkles, FileText, Image, Film, Download, RefreshCw } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Creator() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    theme: '',
    style: '',
    episodes: 1
  })
  const [generating, setGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState(null)

  const genres = ['都市言情', '古风仙侠', '玄幻冒险', '校园青春', '悬疑推理', '科幻未来']
  const styles = ['日系漫画', '国风漫画', '沙雕漫画', '写实风格', 'Q版可爱']

  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => {
      setGeneratedContent({
        script: `《${formData.title}》\n\n第一集：命运的邂逅\n\n场景1：繁华都市街头\n镜头：远景推进\n描述：夕阳西下，城市的霓虹灯开始点亮...\n\n场景2：咖啡厅内\n镜头：中景\n对白：\n男主："没想到会在这里遇见你..."\n女主："这或许就是命运的安排吧。"`,
        characters: [
          { name: '林晨', role: '男主角', desc: '阳光帅气的大学生，性格温和' },
          { name: '苏晴', role: '女主角', desc: '独立自信的职场新人，聪慧美丽' }
        ],
        scenes: 8
      })
      setGenerating(false)
      setStep(2)
    }, 2000)
  }

  return (
    <section className="py-12 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI漫剧创作工坊</h1>
          <p className="text-gray-600">跟随步骤，让AI帮你创作精彩漫剧</p>
        </div>

        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3, 4].map((s) => (
            <React.Fragment key={s}>
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                step >= s ? 'bg-primary-500 text-white' : 'bg-gray-300 text-gray-600'
              } font-semibold transition-all`}>
                {s}
              </div>
              {s < 4 && (
                <div className={`w-16 h-1 ${step > s ? 'bg-primary-500' : 'bg-gray-300'} transition-all`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card max-w-2xl mx-auto"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-primary-500" />
              步骤1：设定剧本基础信息
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  漫剧标题 *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="例如：都市霸总的甜蜜陷阱"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择题材 *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {genres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => setFormData({...formData, genre})}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        formData.genre === genre
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-300 hover:border-primary-300'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  故事主题/关键词
                </label>
                <textarea
                  value={formData.theme}
                  onChange={(e) => setFormData({...formData, theme: e.target.value})}
                  placeholder="例如：一个普通女孩意外成为霸总的契约女友，在相处中逐渐产生真情..."
                  className="input-field h-32 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  画面风格 *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {styles.map((style) => (
                    <button
                      key={style}
                      onClick={() => setFormData({...formData, style})}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        formData.style === style
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-300 hover:border-primary-300'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  集数设置
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.episodes}
                  onChange={(e) => setFormData({...formData, episodes: parseInt(e.target.value)})}
                  className="input-field"
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={!formData.title || !formData.genre || !formData.style || generating}
                className="btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {generating ? (
                  <>
                    <RefreshCw className="w-5 h-5 inline mr-2 animate-spin" />
                    AI正在创作中...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 inline mr-2" />
                    开始AI创作
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && generatedContent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="card">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <FileText className="w-6 h-6 mr-2 text-primary-500" />
                步骤2：查看生成的剧本
              </h2>
              
              <div className="bg-gray-50 p-6 rounded-lg mb-4">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono">
                  {generatedContent.script}
                </pre>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-3">角色设定</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {generatedContent.characters.map((char, idx) => (
                    <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                      <div className="font-semibold text-primary-600">{char.name}</div>
                      <div className="text-sm text-gray-600">{char.role}</div>
                      <div className="text-sm text-gray-700 mt-2">{char.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="btn-secondary">
                  重新生成
                </button>
                <button onClick={() => setStep(3)} className="btn-primary flex-1">
                  继续下一步
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Image className="w-6 h-6 mr-2 text-primary-500" />
              步骤3：生成分镜和画面
            </h2>

            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-4">
                <Image className="w-10 h-10 text-primary-500" />
              </div>
              <p className="text-gray-600 mb-6">AI正在根据剧本生成精美分镜...</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div className="bg-primary-500 h-2 rounded-full w-2/3 animate-pulse"></div>
              </div>
              <button onClick={() => setStep(4)} className="btn-primary">
                查看生成结果
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Film className="w-6 h-6 mr-2 text-primary-500" />
              步骤4：导出成品
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Film className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <div className="font-semibold mb-2">动态漫剧视频</div>
                <div className="text-sm text-gray-600 mb-4">MP4格式，1080P高清</div>
                <button className="btn-primary w-full">
                  <Download className="w-4 h-4 inline mr-2" />
                  下载视频
                </button>
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <div className="font-semibold mb-2">剧本文档</div>
                <div className="text-sm text-gray-600 mb-4">PDF格式，含完整分镜</div>
                <button className="btn-primary w-full">
                  <Download className="w-4 h-4 inline mr-2" />
                  下载剧本
                </button>
              </div>
            </div>

            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
              <div className="font-semibold text-primary-900 mb-2">🎉 恭喜！你的漫剧创作完成</div>
              <div className="text-sm text-primary-700">
                可以直接发布到抖音、快手、B站等平台，开始你的创作之旅！
              </div>
            </div>

            <button onClick={() => setStep(1)} className="btn-secondary w-full">
              创作新的漫剧
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
