import React from 'react'
import { BookOpen, Wand2, Users, Image, Film, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Features() {
  const features = [
    {
      icon: BookOpen,
      title: 'AI剧本生成',
      description: '输入创意关键词,AI自动生成完整剧本大纲和分集剧情,支持多种题材和风格',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Wand2,
      title: '智能分镜设计',
      description: '根据剧本自动生成分镜脚本,包含镜头角度、场景描述和对话气泡',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Users,
      title: '角色智能创作',
      description: 'AI辅助角色设定,自动生成角色外观、性格特征和人物关系图',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: Image,
      title: '画面风格定制',
      description: '多种漫画风格可选,支持日漫、国漫、沙雕漫等不同画风',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Film,
      title: '动态漫剧生成',
      description: '一键生成动态漫剧视频,自动配音、配乐和特效,成品即可发布',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Share2,
      title: '多平台分发',
      description: '支持一键分发到抖音、快手、B站等主流平台,智能推广助力涨粉',
      color: 'from-red-500 to-red-600'
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            强大的AI创作功能
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            从创意到成品,全流程AI智能辅助,让漫剧创作变得简单高效
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:scale-105"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
