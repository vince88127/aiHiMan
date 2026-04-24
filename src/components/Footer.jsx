import React from 'react'
import { Sparkles, Mail, MessageCircle, Github } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-2 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">海漫工场</span>
            </div>
            <p className="text-sm text-gray-400">
              AI驱动的漫剧创作平台，让每个人都能成为优秀的漫剧创作者
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">产品功能</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">AI剧本生成</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">智能分镜</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">角色设计</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">动态漫剧</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">帮助中心</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">使用教程</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">常见问题</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">定价方案</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">联系我们</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">联系方式</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                contact@haiman.com
              </li>
              <li className="flex items-center">
                <MessageCircle className="w-4 h-4 mr-2" />
                在线客服
              </li>
              <li className="flex items-center">
                <Github className="w-4 h-4 mr-2" />
                开源项目
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 海漫工场. All rights reserved. | 
            <a href="#" className="hover:text-primary-400 ml-2">隐私政策</a> | 
            <a href="#" className="hover:text-primary-400 ml-2">服务条款</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
