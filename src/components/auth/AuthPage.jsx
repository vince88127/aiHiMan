import React, { useState } from 'react'
import { User, Lock, Sparkles } from 'lucide-react'
import Logo from '../Logo'
import { useAuth } from '../../context/AuthContext'

// 登录 & 注册 二合一页面
export default function AuthPage({ onSuccess, onCancel }) {
  const { login, register } = useAuth()
  const [mode, setMode] = useState('login') // login | register
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!username.trim() || !password) {
      setError('请填写用户名和密码')
      return
    }
    if (password.length < 6) {
      setError('密码至少 6 位')
      return
    }
    if (mode === 'register' && password !== password2) {
      setError('两次密码不一致')
      return
    }

    const authenticate = mode === 'login' ? login : register
    const result = authenticate({ username: username.trim(), password })
    if (result.ok) {
      onSuccess()
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      {/* 装饰性背景光斑 */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-red-500/20 rounded-full blur-3xl"></div>

      <div className="relative w-full max-w-md">
        <button
          type="button"
          onClick={onCancel}
          className="mb-4 text-sm text-gray-400 hover:text-white"
        >
          ← 返回功能页
        </button>
        {/* 顶部 Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-col items-center">
            <Logo size={64} withText={false} />
            <div className="mt-3 text-2xl font-bold text-white">海漫工场</div>
            <div className="text-sm text-orange-400">AI 创作平台</div>
          </div>
        </div>

        {/* 表单卡片 */}
        <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl p-8 shadow-2xl">
          {/* Tab 切换 */}
          <div className="flex mb-6 bg-gray-800/50 rounded-lg p-1">
            <button
              onClick={() => { setMode('login'); setError('') }}
              className={`flex-1 py-2 rounded-md text-sm transition-all ${
                mode === 'login' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white' : 'text-gray-400'
              }`}
            >
              登录
            </button>
            <button
              onClick={() => { setMode('register'); setError('') }}
              className={`flex-1 py-2 rounded-md text-sm transition-all ${
                mode === 'register' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white' : 'text-gray-400'
              }`}
            >
              注册
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 用户名 */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">用户名 / 手机号</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="请输入用户名"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            {/* 密码 */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">密码</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="至少 6 位"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            {/* 注册：确认密码 */}
            {mode === 'register' && (
              <div>
                <label className="block text-gray-300 text-sm mb-2">确认密码</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="password"
                    value={password2}
                    onChange={(e) => setPassword2(e.target.value)}
                    placeholder="再次输入密码"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>
            )}

            {/* 错误提示 */}
            {error && (
              <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            {/* 提交按钮 */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:shadow-lg hover:shadow-orange-500/30 text-white py-2.5 rounded-lg font-medium transition-all disabled:opacity-50"
            >
              {mode === 'login' ? '登 录' : '注 册'}
            </button>

            {mode === 'register' && (
              <div className="text-center text-xs text-gray-500 flex items-center justify-center space-x-1">
                <Sparkles className="w-3 h-3 text-orange-500" />
                <span>注册即赠送 100 椰子算力</span>
              </div>
            )}
          </form>
        </div>

        <div className="text-center mt-4 text-xs text-gray-600">
          海漫工场 © 2026 · 本平台由海漫提供 AI 能力
        </div>
      </div>
    </div>
  )
}
