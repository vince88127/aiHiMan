import React from 'react'
import { Plus } from 'lucide-react'
import { useDrama } from '../../context/DramaContext'

// 步骤3：智能分集
// 展示生成的分集剧本，可编辑
export default function Step3Episodes() {
  const {
    episodes, setEpisodes,
    currentEpisode, setCurrentEpisode,
    setCurrentStep,
    setCharacters
  } = useDrama()

  // 添加一集
  const addEpisode = () => {
    const n = episodes.length + 1
    setEpisodes([...episodes, { id: n, title: `第${n}集`, content: '【场景1】...' }])
  }

  // 更新当前集内容
  const updateContent = (content) => {
    const newEps = [...episodes]
    newEps[currentEpisode] = { ...newEps[currentEpisode], content }
    setEpisodes(newEps)
  }

  // 下一步 - 生成默认角色
  const handleNext = () => {
    // 根据剧本内容生成默认角色（模拟 AI 分析）
    const defaultChars = [
      { id: 1, name: '林洲', role: '末世游民/锈骨锁领袖', desc: '俊朗帅气男人，通透冷调肤色，亚洲，男性，22岁，超模身材(身材上下身比例为3:8)，整体是莫兰迪淡淡的低饱和度浅色调色系。黑色短碎发。身穿浅灰色连帽防风作战服内搭黑色修身背心。', voice: '冷酷哥哥', image: null, public: true },
      { id: 2, name: '莫辰', role: '伊甸园园主', desc: '俊朗帅气男人，通透冷调肤色，亚洲，男性，30岁，超模身材(身材上下身比例为3:8)，整体是莫兰迪淡淡的低饱和度浅色调色系。黑色向后梳理的油头。', voice: '冷酷哥哥', image: null, public: true },
      { id: 3, name: '苏晴', role: '祭司/试验田农人', desc: '绝美冷白皮肤女人，纯蘸动人，完美身材，小头小脸，女性，24岁，超模身材(身材上下身比例为3:8)，整体是莫兰迪淡淡的低饱和度浅色调色系。', voice: '激情解说', image: null, public: true },
      { id: 4, name: '老K', role: '荒野猎人', desc: '亚洲，男性，62岁，瘦削，整体是莫兰迪淡淡的低饱和度浅色调色系。灰白色流乱短发。身穿破损的深棕色夹克内搭外套蓝绸衬衫。', voice: '华韵爷爷', image: null, public: true },
    ]
    setCharacters(defaultChars)
    setCurrentStep(4)
  }

  const curEp = episodes[currentEpisode]

  return (
    <div className="h-full flex">
      {/* 左侧剧集列表 */}
      <div className="w-48 bg-black border-r border-gray-800 p-3 flex flex-col">
        <div className="text-white font-bold mb-2 px-2">剧集</div>
        <div className="text-xs text-gray-500 mb-3 px-2">鼠标选中剧集可向上合并</div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {episodes.map((ep, idx) => (
            <button
              key={ep.id}
              onClick={() => setCurrentEpisode(idx)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all ${
                currentEpisode === idx
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-900 text-gray-300 hover:bg-gray-800'
              }`}
            >
              {ep.title}
            </button>
          ))}
        </div>
        <button
          onClick={addEpisode}
          className="mt-2 w-full flex items-center justify-center space-x-1 py-2 text-gray-400 hover:text-white text-sm border border-dashed border-gray-700 rounded-lg"
        >
          <Plus className="w-4 h-4" />
          <span>添加剧集</span>
        </button>
      </div>

      {/* 中间/右侧 剧集内容编辑 */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-white font-medium mb-3">
              剧集内容编辑 - {curEp?.title}
            </div>
            <div className="bg-gray-900/60 rounded-2xl p-5">
              <textarea
                value={curEp?.content || ''}
                onChange={(e) => updateContent(e.target.value)}
                className="w-full h-[500px] bg-transparent text-gray-300 focus:outline-none resize-none text-sm leading-relaxed whitespace-pre-wrap"
              />
              <div className="flex justify-end text-gray-500 text-xs mt-2">
                {(curEp?.content || '').length}
              </div>
            </div>
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="p-4 flex justify-center border-t border-gray-800">
          <button
            onClick={handleNext}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:shadow-lg hover:shadow-orange-500/50 text-white px-12 py-3 rounded-full font-medium transition-all"
          >
            下一步 参考角色形象
          </button>
        </div>
      </div>
    </div>
  )
}
