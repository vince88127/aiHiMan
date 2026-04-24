import React, { useState } from 'react'
import { Search, BookOpen, TrendingUp, Clock, Eye, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ScriptLibrary() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const categories = ['全部', '都市言情', '古风仙侠', '玄幻冒险', '校园青春', '悬疑推理']

  const scripts = [
    {
      id: 1,
      title: '霸总的契约甜妻',
      category: '都市言情',
      episodes: 80,
      views: '1250万',
      likes: '85万',
      cover: 'https://via.placeholder.com/300x400/f97316/ffffff?text=霸总甜妻',
      desc: '普通女孩意外成为霸总的契约女友，在相处中逐渐产生真情...',
      hot: true
    },
    {
      id: 2,
      title: '仙途逆袭传',
      category: '古风仙侠',
      episodes: 120,
      views: '980万',
      likes: '62万',
      cover: 'https://via.placeholder.com/300x400/8b5cf6/ffffff?text=仙途逆袭',
      desc: '废柴少年意外获得上古传承，踏上修仙逆袭之路...',
      hot: true
    },
    {
      id: 3,
      title: '校园恋爱日记',
      category: '校园青春',
      episodes: 60,
      views: '750万',
      likes: '48万',
      cover: 'https://via.placeholder.com/300x400/ec4899/ffffff?text=校园恋爱',
      desc: '高中生的青春恋爱故事，甜蜜又温馨...',
      hot: false
    },
    {
      id: 4,
      title: '末世求生录',
      category: '玄幻冒险',
      episodes: 100,
      views: '1100万',
      likes: '71万',
      cover: 'https://via.placeholder.com/300x400/10b981/ffffff?text=末世求生',
      desc: '末世来临，主角带领团队在废土中求生...',
      hot: true
    },
    {
      id: 5,
      title: '悬案追凶',
      category: '悬疑推理',
      episodes: 50,
      views: '650万',
      likes: '42万',
      cover: 'https://via.placeholder.com/300x400/6366f1/ffffff?text=悬案追凶',
      desc: '天才侦探破解一个个离奇案件，揭开真相...',
      hot: false
    },
    {
      id: 6,
      title: '星际穿越之旅',
      category: '玄幻冒险',
      episodes: 90,
      views: '820万',
      likes: '55万',
      cover: 'https://via.placeholder.com/300x400/0ea5e9/ffffff?text=星际穿越',
      desc: '人类探索宇宙深处，发现未知文明...',
      hot: false
    },
  ]

  const filteredScripts = scripts.filter(script => {
    const matchesSearch = script.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === '全部' || script.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <section className="py-12 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">爆款剧本库</h1>
          <p className="text-gray-600">精选优质剧本，一键开始创作</p>
        </div>

        <div className="card mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索剧本标题..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScripts.map((script, index) => (
            <motion.div
              key={script.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="card group cursor-pointer hover:scale-105 relative overflow-hidden"
            >
              {script.hot && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center z-10">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  热门
                </div>
              )}

              <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img
                  src={script.cover}
                  alt={script.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {script.title}
              </h3>

              <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded">
                  {script.category}
                </span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {script.episodes}集
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {script.desc}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className="flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {script.views}
                </span>
                <span className="flex items-center">
                  <Heart className="w-4 h-4 mr-1" />
                  {script.likes}
                </span>
              </div>

              <button className="btn-primary w-full text-sm">
                <BookOpen className="w-4 h-4 inline mr-2" />
                使用此剧本创作
              </button>
            </motion.div>
          ))}
        </div>

        {filteredScripts.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">没有找到相关剧本</p>
          </div>
        )}
      </div>
    </section>
  )
}
