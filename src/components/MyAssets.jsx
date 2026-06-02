import React, { useState } from 'react'
import { Video, FileText, User, MapPin, Package } from 'lucide-react'
import { useProjects } from '../context/ProjectsContext'

// 我的素材：创作素材（视频）/ 剧本库 / 主体库（角色、场景、道具）
// 音色库、音效库、音乐库暂时不显示内容
export default function MyAssets() {
  const { getAllAssets } = useProjects()
  const [tab, setTab] = useState('create') // create | script | subject

  const allAssets = getAllAssets()

  // 创作素材 = 完整一集视频（type='final'）
  const createAssets = allAssets.filter(a => a.type === 'final')
  // 剧本库 = 剧本（type='script'）
  const scriptAssets = allAssets.filter(a => a.type === 'script')
  // 主体库 = 角色 + 场景 + 道具
  const characterAssets = allAssets.filter(a => a.type === 'character')
  const sceneAssets = allAssets.filter(a => a.type === 'scene')
  const propAssets = allAssets.filter(a => a.type === 'prop')

  const tabs = [
    { id: 'create', label: '创作素材' },
    { id: 'script', label: '剧本库' },
    { id: 'subject', label: '主体库' },
    { id: 'voice', label: '音色库', disabled: true },
    { id: 'sfx', label: '音效库', disabled: true },
    { id: 'music', label: '音乐库', disabled: true },
  ]

  const fmt = (iso) => {
    if (!iso) return ''
    try {
      const d = new Date(iso)
      const pad = (n) => String(n).padStart(2, '0')
      return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
    } catch { return '' }
  }

  return (
    <div className="min-h-full bg-[#0f1012] p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex space-x-2 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => !t.disabled && setTab(t.id)}
            disabled={t.disabled}
            className={`px-4 py-2 rounded-md text-xs whitespace-nowrap transition-all ${
              tab === t.id
                ? 'bg-[#2b2c31] text-orange-500 font-semibold'
                : t.disabled
                ? 'bg-[#17181c] text-gray-600 cursor-not-allowed'
                : 'bg-[#1b1c20] text-gray-400 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
        </div>
        <div className="w-64 h-8 rounded-md bg-[#191a1e] border border-[#26272d] px-3 flex items-center text-xs text-gray-500">
          请输入关键词/项目搜索
        </div>
      </div>

      {/* 创作素材（视频） */}
      {tab === 'create' && (
        <AssetGrid
          items={createAssets}
          emptyIcon={Video}
          emptyText="还没有完整一集视频"
          emptyHint="完成七步成片的全部流程后，会自动出现在这里"
          renderItem={(a) => (
            <div key={a.id} className="bg-[#1a1b1f] border border-[#26272d] rounded-md overflow-hidden hover:ring-1 hover:ring-orange-500 transition-all">
              <div className="aspect-video bg-[#18191d] overflow-hidden relative">
                {a.cover ? (
                  <img src={a.cover} alt={a.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><Video className="w-12 h-12 text-gray-600" /></div>
                )}
                <div className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center space-x-1">
                  <Video className="w-3 h-3" /><span>视频</span>
                </div>
              </div>
              <div className="p-2.5">
                <div className="text-white text-sm truncate mb-1">{a.title}</div>
                <div className="text-gray-500 text-xs">{fmt(a.createdAt)}</div>
                <div className="text-gray-500 text-xs mt-1">来自：{a.projectName}</div>
              </div>
            </div>
          )}
        />
      )}

      {/* 剧本库 */}
      {tab === 'script' && (
        <AssetGrid
          items={scriptAssets}
          cols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          emptyIcon={FileText}
          emptyText="还没有剧本"
          emptyHint="在七步创作第2步改写剧本后会出现在这里"
          renderItem={(a) => (
            <div key={a.id} className="bg-[#eee9d7] text-gray-900 rounded-md p-4 hover:ring-1 hover:ring-orange-500 transition-all min-h-[170px] flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <div className="font-bold text-gray-900 truncate">{a.projectName}</div>
                <div className="text-xs text-gray-500">集数：{a.episodes}</div>
              </div>
              <div className="text-xs text-gray-500 mb-2">总字数：{a.totalChars}</div>
              <div className="text-xs text-gray-700 flex-1 line-clamp-6 leading-relaxed">
                {a.content}...
              </div>
              <div className="text-xs text-gray-500 mt-2">{fmt(a.createdAt)}</div>
            </div>
          )}
        />
      )}

      {/* 主体库：角色 / 场景 / 道具 */}
      {tab === 'subject' && (
        <SubjectTab
          characters={characterAssets}
          scenes={sceneAssets}
          props={propAssets}
          fmt={fmt}
        />
      )}
    </div>
  )
}

// 通用素材网格
function AssetGrid({ items, cols = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4', renderItem, emptyIcon: EmptyIcon, emptyText, emptyHint }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500 bg-[#141519] border border-[#24252a] rounded-xl">
        {EmptyIcon && <EmptyIcon className="w-16 h-16 mb-4 opacity-50" />}
        <p className="text-lg mb-2">{emptyText}</p>
        {emptyHint && <p className="text-sm">{emptyHint}</p>}
      </div>
    )
  }
  return <div className={`grid ${cols} gap-3`}>{items.map(renderItem)}</div>
}

// 主体库 sub-tab：角色 / 场景 / 道具
function SubjectTab({ characters, scenes, props, fmt }) {
  const [sub, setSub] = useState('character')

  const subTabs = [
    { id: 'character', label: '角色', icon: User, count: characters.length },
    { id: 'scene', label: '场景', icon: MapPin, count: scenes.length },
    { id: 'prop', label: '道具', icon: Package, count: props.length },
  ]

  const renderCard = (a) => (
    <div key={a.id} className="bg-[#1a1b1f] border border-[#26272d] rounded-md overflow-hidden hover:ring-1 hover:ring-orange-500 transition-all">
      <div className="aspect-[3/4] bg-[#18191d] overflow-hidden">
        {a.image ? (
          <img src={a.image} alt={a.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🍊</div>
        )}
      </div>
      <div className="p-2.5">
        <div className="text-white text-sm truncate">{a.name}</div>
        <div className="text-gray-500 text-xs mt-0.5">由我创建</div>
        <div className="text-gray-500 text-xs mt-1">{a.projectName}</div>
      </div>
    </div>
  )

  return (
    <div>
      {/* 子 tab */}
      <div className="flex items-center space-x-4 mb-4">
        {subTabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setSub(t.id)}
            className={`flex items-center space-x-1 text-xs transition-all ${
              sub === t.id ? 'text-orange-500' : 'text-gray-400 hover:text-white'
            }`}
          >
            <t.icon className="w-4 h-4" />
            <span>{t.label}</span>
            <span className="text-xs">({t.count})</span>
          </button>
        ))}
      </div>

      {sub === 'character' && (
        characters.length === 0
          ? <EmptyState icon={User} text="还没有角色资产" hint="在七步创作第4步生成角色后会出现在这里" />
          : <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">{characters.map(renderCard)}</div>
      )}

      {sub === 'scene' && (
        scenes.length === 0
          ? <EmptyState icon={MapPin} text="还没有场景资产" hint="进入七步创作第5步后会自动提取场景" />
          : <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">{scenes.map(renderCard)}</div>
      )}

      {sub === 'prop' && (
        props.length === 0
          ? <EmptyState icon={Package} text="还没有道具资产" hint="进入七步创作第5步后会自动提取道具" />
          : <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">{props.map(renderCard)}</div>
      )}
    </div>
  )
}

function EmptyState({ icon: Icon, text, hint }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-gray-500 bg-[#141519] border border-[#24252a] rounded-xl">
      <Icon className="w-16 h-16 mb-4 opacity-50" />
      <p className="text-lg mb-2">{text}</p>
      <p className="text-sm">{hint}</p>
    </div>
  )
}
