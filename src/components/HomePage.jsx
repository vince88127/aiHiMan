import React, { useState } from 'react'
import { Sparkles, Image, BookOpen, Wand2, Film, Palette, Music, Video } from 'lucide-react'

export default function HomePage({ onOpenDrama }) {
  // 主卡片标题到剧种类型的映射
  const titleToType = {
    'AI漫剧': '漫剧',
    'AI真人剧': '真人剧',
    'AI海外剧': '海外剧',
  }
  const mainCards = [
    {
      id: 1,
      title: 'AI漫剧',
      icon: '🎬',
      gradient: 'from-blue-500 to-purple-600',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'AI真人剧',
      icon: '👥',
      gradient: 'from-orange-500 to-red-600',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'AI海外剧',
      icon: '😄',
      gradient: 'from-cyan-400 to-blue-500',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'AI剧本',
      icon: '📝',
      gradient: 'from-purple-500 to-pink-600',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop'
    },
  ]

  const aiTools = [
    { icon: Film, title: '海漫AI工作台', desc: '打开海漫AI工作台', href: 'https://tools.himanai.com/' },
    { icon: Video, title: '短视频工具', tag: '去码', desc: '爆款AI短视频' },
    { icon: Image, title: 'AI图片', desc: '高清图片一键生成' },
    { icon: Palette, title: '过人脸工具', desc: '人脸识别一键过检' },
    { icon: Music, title: 'AI配音', desc: '专业配音一键生成' },
    { icon: Wand2, title: '角色一致性', desc: '角色形象保持一致' },
  ]

  const heroTabs = ['微短剧', '生视频', '生图片', '商业视频']

  const featuredContent = [
    {
      id: 1,
      title: 'Seedance 2.0 满血版重磅来袭',
      subtitle: '仿真人跳动力 Next Level',
      tags: ['真人舞蹈', '舞蹈社', '今日推荐', '5天前产品'],
      gradient: 'from-purple-600 to-blue-600',
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: '复古风情大片',
      gradient: 'from-orange-500 to-red-600',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: '浪漫邂逅',
      gradient: 'from-pink-500 to-rose-600',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop'
    },
  ]

  const gallery = [
    { title: '古风婚礼', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=520&h=360&fit=crop', span: 'col-span-1 row-span-1' },
    { title: '电影镜头', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=520&h=360&fit=crop', span: 'col-span-1 row-span-1' },
    { title: '红色舞台', image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=760&h=420&fit=crop', span: 'col-span-2 row-span-1' },
    { title: '棋局国风', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=520&h=360&fit=crop', span: 'col-span-1 row-span-1' },
    { title: '梦幻恋人', image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=760&h=520&fit=crop', span: 'col-span-2 row-span-2' },
    { title: '探戈舞会', image: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=760&h=520&fit=crop', span: 'col-span-2 row-span-2' },
    { title: '龙骑士', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=520&h=520&fit=crop', span: 'col-span-1 row-span-2' },
    { title: '废墟战士', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=520&h=520&fit=crop', span: 'col-span-1 row-span-2' },
    { title: '古代将军', image: 'https://images.unsplash.com/photo-1578320743020-0bb44cf89f25?w=520&h=520&fit=crop', span: 'col-span-1 row-span-2' },
    { title: '丛林战场', image: 'https://images.unsplash.com/photo-1542401886-65d6c61db217?w=760&h=420&fit=crop', span: 'col-span-2 row-span-1' },
    { title: '青春校园', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=520&h=520&fit=crop', span: 'col-span-1 row-span-2' },
    { title: '竹林决战', image: 'https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?w=760&h=420&fit=crop', span: 'col-span-2 row-span-1' },
  ]

  const [activeTab, setActiveTab] = useState(heroTabs[0])

  return (
    <div className="bg-[#0f1012] min-h-full">
      <div className="sticky top-0 z-10 h-10 bg-[#111214]/95 backdrop-blur border-b border-[#24252a] px-4 flex items-center space-x-6">
        {heroTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`h-10 text-xs font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? 'text-white border-orange-500'
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-3 space-y-4">
      <div className="grid grid-cols-4 gap-2">
        {mainCards.map((card) => (
          <div
            key={card.id}
            onClick={() => {
              const type = titleToType[card.title]
              if (type && onOpenDrama) onOpenDrama(type)
            }}
            className="relative group cursor-pointer rounded-md overflow-hidden border border-[#24252a] hover:border-orange-500 transition-all bg-[#191a1e]"
          >
            <div className="aspect-[16/7] relative">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${card.gradient} opacity-50`}></div>
              <div className="absolute bottom-3 left-3 flex items-center space-x-2">
                <span className="text-lg">{card.icon}</span>
                <span className="text-white font-bold text-sm">{card.title}</span>
              </div>
              <div className="absolute top-2 right-2 bg-white/15 backdrop-blur-sm rounded-full p-1.5">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-white">AI工具</h2>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {aiTools.map((tool) => {
            const Card = tool.href ? 'a' : 'div'
            return (
              <Card
                key={tool.title}
                href={tool.href}
                className="bg-[#171922] hover:bg-[#20232d] rounded-md p-3 cursor-pointer transition-all group border border-[#252833] hover:border-orange-500"
              >
                <div className="bg-gradient-to-br from-orange-500 to-red-500 w-8 h-8 rounded-md flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <tool.icon className="w-4 h-4 text-white" />
                </div>
                <div className="text-white font-medium text-xs mb-1 flex items-center">
                  {tool.title}
                  {tool.tag && (
                    <span className="ml-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded">
                      {tool.tag}
                    </span>
                  )}
                </div>
                <div className="text-gray-500 text-[11px]">{tool.desc}</div>
              </Card>
            )
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-white">精选推荐</h2>
          <div className="text-[11px] text-gray-500">参考热门创作案例 · {activeTab}</div>
        </div>
        <div className="grid grid-cols-6 auto-rows-[118px] gap-1.5">
          {gallery.map((item, index) => (
            <div key={index} className={`relative rounded overflow-hidden cursor-pointer group bg-[#17181c] ${item.span}`}>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute left-2 bottom-2 text-xs text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden">
        <div className="grid grid-cols-3 gap-4">
          {featuredContent.map((item, index) => (
            <div key={item.id}>
              <div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  )
}
