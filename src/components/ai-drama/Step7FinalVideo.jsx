import React, { useState } from 'react'
import { Upload, Play, Download } from 'lucide-react'
import { useDrama } from '../../context/DramaContext'

// 步骤7：成片
// 设置封面、选择字幕样式、选择背景音乐，生成视频，导出
export default function Step7FinalVideo() {
  const {
    episodes, currentEpisode, setCurrentEpisode,
    finalSettings, setFinalSettings,
    projectConfig,
    setCurrentStep,
    consume
  } = useDrama()

  const [tab, setTab] = useState('cover') // cover | subtitle | music
  const [generated, setGenerated] = useState(false)
  const [generating, setGenerating] = useState(false)

  // 字幕样式选项
  const subtitleStyles = [
    { id: 0, label: '无字幕', demo: '🚫' },
    { id: 1, label: '字幕样式', style: 'text-white' },
    { id: 2, label: '字幕样式', style: 'text-yellow-400' },
    { id: 3, label: '字幕样式', style: 'text-yellow-300' },
    { id: 4, label: '字幕样式', style: 'text-pink-500' },
    { id: 5, label: '字幕样式', style: 'text-white border-b border-white' },
    { id: 6, label: '字幕样式', style: 'text-green-400' },
    { id: 7, label: '字幕样式', style: 'text-orange-500' },
    { id: 8, label: '字幕样式', style: 'text-white' },
    { id: 9, label: '字幕样式', style: 'text-red-500' },
    { id: 10, label: '字幕样式', style: 'text-yellow-500' },
    { id: 11, label: '字幕样式', style: 'text-white' },
  ]

  // 背景音乐选项
  const musicList = [
    '回忆治愈', '紧张刺激', '动作悬疑 1', '动作悬疑 2',
    '日系青春', '伤感虐恋', '甜甜恋爱', '甜系心动'
  ]

  // 封面候选图
  const coverImages = [
    'https://images.unsplash.com/photo-1578320743020-0bb44cf89f25?w=300&h=500&fit=crop',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300&h=500&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=500&fit=crop',
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=300&h=500&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=500&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=500&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=500&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=500&fit=crop',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=500&fit=crop',
  ]
  const [selectedCoverIdx, setSelectedCoverIdx] = useState(0)

  // 生成视频
  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
      setGenerated(true)
      // 记录完整一集视频素材（消耗 50 椰子合成）
      consume(50, {
        type: 'final',
        title: `${projectConfig.name || '未命名'}_${episodes[currentEpisode]?.title || ''}`,
        episode: currentEpisode + 1,
        cover: coverImages[selectedCoverIdx]
      })
    }, 2500)
  }

  // 导出视频
  const handleExport = () => {
    alert('视频已开始导出，请稍等...')
  }

  // 如果已生成，显示播放页面
  if (generated) {
    return (
      <div className="h-full flex">
        <div className="w-24 bg-black border-r border-gray-800 p-2 flex flex-col">
          <div className="text-white text-xs font-bold mb-2 text-center">剧集</div>
          <div className="flex-1 overflow-y-auto space-y-1">
            {episodes.map((ep, idx) => (
              <button
                key={ep.id}
                onClick={() => setCurrentEpisode(idx)}
                className={`w-full text-left px-2 py-1.5 rounded text-xs ${
                  currentEpisode === idx ? 'bg-orange-500 text-white' : 'bg-gray-900 text-gray-300'
                }`}
              >
                {ep.title}
              </button>
            ))}
          </div>
        </div>

        {/* 视频播放区 */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-end p-4 space-x-2">
            <button
              onClick={() => setCurrentStep(6)}
              className="bg-gray-800 border border-gray-700 text-white text-sm px-4 py-1.5 rounded"
            >
              返回编辑
            </button>
            <button
              onClick={handleExport}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm px-4 py-1.5 rounded flex items-center space-x-1"
            >
              <Download className="w-4 h-4" />
              <span>导出</span>
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center p-6">
            <div className="aspect-[9/16] h-full max-h-[600px] bg-gray-900 rounded-lg overflow-hidden relative">
              <img src={coverImages[selectedCoverIdx]} alt="final" className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
                <span>🚫</span><span>小窗口播放</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center space-x-3 text-white text-sm">
                  <Play className="w-5 h-5" />
                  <span>0:00 / 2:09</span>
                  <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 w-0"></div>
                  </div>
                  <span>🔊</span>
                  <span>⛶</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex">
      {/* 左侧剧集 */}
      <div className="w-24 bg-black border-r border-gray-800 p-2 flex flex-col">
        <div className="text-white text-xs font-bold mb-2 text-center">剧集</div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {episodes.map((ep, idx) => (
            <button
              key={ep.id}
              onClick={() => setCurrentEpisode(idx)}
              className={`w-full text-left px-2 py-1.5 rounded text-xs ${
                currentEpisode === idx ? 'bg-orange-500 text-white' : 'bg-gray-900 text-gray-300'
              }`}
            >
              {ep.title}
            </button>
          ))}
        </div>
      </div>

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 顶部操作栏 */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-gray-800">
          <div className="flex items-center space-x-6">
            {[
              { id: 'cover', label: '封面设置' },
              { id: 'subtitle', label: '字幕设置' },
              { id: 'music', label: '背景音乐' },
            ].map((t) => (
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
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentStep(6)}
              className="bg-gray-800 border border-gray-700 text-white text-sm px-4 py-1.5 rounded"
            >
              返回编辑分镜图
            </button>
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm px-4 py-1.5 rounded disabled:opacity-50"
            >
              {generating ? '生成中...' : '生成视频'}
            </button>
          </div>
        </div>

        {/* 根据 tab 显示内容 */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'cover' && (
            <CoverTab
              images={coverImages}
              selectedIdx={selectedCoverIdx}
              setSelectedIdx={setSelectedCoverIdx}
              episodes={episodes}
              currentEpisode={currentEpisode}
            />
          )}
          {tab === 'subtitle' && (
            <SubtitleTab
              styles={subtitleStyles}
              currentCover={coverImages[selectedCoverIdx]}
              selected={finalSettings.subtitleStyle}
              onSelect={(id) => setFinalSettings({ ...finalSettings, subtitleStyle: id })}
            />
          )}
          {tab === 'music' && (
            <MusicTab
              list={musicList}
              volume={finalSettings.bgMusicVolume}
              selected={finalSettings.bgMusic}
              onVolumeChange={(v) => setFinalSettings({ ...finalSettings, bgMusicVolume: v })}
              onSelect={(m) => setFinalSettings({ ...finalSettings, bgMusic: m })}
            />
          )}
        </div>
      </div>
    </div>
  )
}

// 封面设置标签页
function CoverTab({ images, selectedIdx, setSelectedIdx, episodes, currentEpisode }) {
  return (
    <div className="flex flex-col items-center">
      <div className="aspect-[9/16] w-64 rounded-lg overflow-hidden bg-gray-900 mb-4">
        <img src={images[selectedIdx]} alt="cover" className="w-full h-full object-cover" />
      </div>

      {/* 封面候选缩略图 */}
      <div className="flex space-x-2 overflow-x-auto max-w-full pb-2 mb-4">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelectedIdx(i)}
            className={`flex-shrink-0 w-16 aspect-[9/16] rounded overflow-hidden border-2 ${
              selectedIdx === i ? 'border-orange-500' : 'border-transparent'
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* 封面标题 */}
      <div className="w-full max-w-md">
        <label className="block text-white text-sm mb-2">封面标题</label>
        <input
          type="text"
          defaultValue={`${episodes[currentEpisode]?.title || ''}_第1集`}
          className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-orange-500"
        />
      </div>
    </div>
  )
}

// 字幕设置标签页
function SubtitleTab({ styles, currentCover, selected, onSelect }) {
  const sel = styles.find(s => s.id === selected) || styles[0]
  return (
    <div className="flex flex-col items-center">
      <div className="aspect-[9/16] w-64 rounded-lg overflow-hidden bg-gray-900 mb-6 relative">
        <img src={currentCover} alt="preview" className="w-full h-full object-cover" />
        {selected !== 0 && (
          <div className="absolute top-1/2 left-0 right-0 text-center -translate-y-1/2">
            <span className={`text-lg font-bold ${sel.style || 'text-white'}`}>字幕样式</span>
          </div>
        )}
      </div>

      <div className="w-full">
        <div className="text-white text-sm mb-3">字幕样式</div>
        <div className="grid grid-cols-6 gap-3">
          {styles.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelect(s.id)}
              className={`py-3 rounded-lg border transition-all ${
                selected === s.id
                  ? 'border-orange-500 bg-gray-800'
                  : 'border-gray-700 bg-gray-900 hover:border-gray-500'
              }`}
            >
              {s.id === 0 ? (
                <span className="text-gray-400 text-sm">🚫 无字幕</span>
              ) : (
                <span className={`font-bold ${s.style}`}>字幕样式</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// 背景音乐标签页
function MusicTab({ list, volume, selected, onVolumeChange, onSelect }) {
  return (
    <div className="max-w-3xl mx-auto">
      {/* 音量调节 */}
      <div className="mb-6">
        <div className="text-white text-sm mb-3">背景音量调节</div>
        <div className="flex items-center space-x-3">
          <span className="text-gray-400">🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => onVolumeChange(parseInt(e.target.value))}
            className="flex-1 accent-orange-500"
          />
          <span className="text-gray-400 text-sm w-12 text-right">{volume}%</span>
        </div>
      </div>

      {/* 选择背景音乐 */}
      <div className="flex items-center justify-between mb-3">
        <div className="text-white text-sm">选择背景音乐</div>
        <div className="flex items-center space-x-2">
          <button className="text-gray-400 text-xs px-3 py-1 border border-gray-700 rounded">
            📥 从资产选取
          </button>
          <button className="text-gray-400 text-xs px-3 py-1 border border-gray-700 rounded flex items-center space-x-1">
            <Upload className="w-3 h-3" /><span>上传音乐</span>
          </button>
        </div>
      </div>

      {/* 音乐列表 */}
      <div className="space-y-2">
        <button
          onClick={() => onSelect(null)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-all ${
            selected === null
              ? 'border-orange-500 bg-orange-500/10'
              : 'border-gray-700 bg-gray-900 hover:border-gray-500'
          }`}
        >
          <span className={selected === null ? 'text-orange-500' : 'text-white'}>无音乐</span>
          {selected === null && (
            <span className="text-orange-500 text-xs">批量应用到全剧 使用中</span>
          )}
        </button>
        {list.map((m) => (
          <button
            key={m}
            onClick={() => onSelect(m)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-all ${
              selected === m
                ? 'border-orange-500 bg-orange-500/10'
                : 'border-gray-700 bg-gray-900 hover:border-gray-500'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className="text-orange-500">🎵</span>
              <span className={selected === m ? 'text-orange-500' : 'text-white'}>{m}</span>
            </div>
            <button className="text-gray-400 hover:text-orange-500">
              <Play className="w-4 h-4" />
            </button>
          </button>
        ))}
      </div>
    </div>
  )
}
