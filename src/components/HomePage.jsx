import React from 'react'
import { Sparkles, Users, Image, BookOpen, Wand2, Film, Palette, Music, Video, MessageSquare } from 'lucide-react'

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
    { icon: Video, title: '短视频工具', tag: '去码', desc: '爆款AI短视频' },
    { icon: Image, title: 'AI图片', desc: '高清图片一键生成' },
    { icon: Film, title: 'AI视频', desc: '创意视频一键生成' },
    { icon: Palette, title: '过人脸工具', desc: '人脸识别一键过检' },
    { icon: Music, title: 'AI配音', desc: '专业配音一键生成' },
    { icon: Wand2, title: '角色一致性', desc: '角色形象保持一致' },
  ]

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

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {mainCards.map((card) => (
          <div
            key={card.id}
            onClick={() => {
              const type = titleToType[card.title]
              if (type && onOpenDrama) onOpenDrama(type)
            }}
            className="relative group cursor-pointer rounded-xl overflow-hidden border-2 border-transparent hover:border-orange-500 transition-all"
          >
            <div className="aspect-[4/3] relative">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${card.gradient} opacity-60`}></div>
              <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                <span className="text-2xl">{card.icon}</span>
                <span className="text-white font-bold text-lg">{card.title}</span>
              </div>
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">AI工具</h2>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {aiTools.map((tool, index) => (
            <div
              key={index}
              className="bg-gray-900 hover:bg-gray-800 rounded-xl p-4 cursor-pointer transition-all group border border-gray-800 hover:border-orange-500"
            >
              <div className="bg-gradient-to-br from-orange-500 to-red-500 w-12 h-12 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <tool.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-white font-medium text-sm mb-1 flex items-center">
                {tool.title}
                {tool.tag && (
                  <span className="ml-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                    {tool.tag}
                  </span>
                )}
              </div>
              <div className="text-gray-400 text-xs">{tool.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">精选推荐</h2>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {featuredContent.map((item, index) => (
            <div
              key={item.id}
              className={`relative rounded-xl overflow-hidden cursor-pointer group ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <div className={index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${item.gradient} opacity-40`}></div>
                
                {index === 0 ? (
                  <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8">
                    <h3 className="text-4xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xl text-white/90 mb-6">{item.subtitle}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {item.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-gray-900 rounded-xl overflow-hidden cursor-pointer hover:bg-gray-800 transition-all border border-gray-800 hover:border-orange-500"
          >
            <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800"></div>
            <div className="p-3">
              <div className="text-white text-sm font-medium mb-1">精彩内容 {item}</div>
              <div className="text-gray-400 text-xs">点击查看更多</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
