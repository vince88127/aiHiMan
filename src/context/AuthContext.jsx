import React, { createContext, useContext, useState, useEffect } from 'react'

// 简单的认证系统，使用 localStorage 模拟（不涉及真实后端）
const AuthContext = createContext()

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

const USERS_KEY = 'haiman_users'
const CURRENT_USER_KEY = 'haiman_current_user'

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)

  // 初始化时读取当前登录用户
  useEffect(() => {
    const stored = localStorage.getItem(CURRENT_USER_KEY)
    if (stored) {
      try {
        setCurrentUser(JSON.parse(stored))
      } catch (e) { /* ignore */ }
    }
  }, [])

  // 读取所有用户
  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    } catch { return [] }
  }

  const saveUsers = (users) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }

  // 注册：用户名 + 密码
  const register = ({ username, password }) => {
    const users = getUsers()
    if (users.find(u => u.username === username)) {
      return { ok: false, error: '该用户名已被注册' }
    }
    const newUser = {
      id: 'U' + Date.now(),
      username,
      password, // 真实环境应加密，这里仅 demo
      phone: username.startsWith('1') && username.length === 11 ? username : '',
      createdAt: new Date().toISOString(),
      coconuts: 100 // 注册赠送 100 椰子（算力代币）
    }
    users.push(newUser)
    saveUsers(users)
    const { password: _, ...safeUser } = newUser
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser))
    setCurrentUser(safeUser)
    return { ok: true }
  }

  // 登录
  const login = ({ username, password }) => {
    const users = getUsers()
    const user = users.find(u => u.username === username && u.password === password)
    if (!user) return { ok: false, error: '用户名或密码错误' }
    const { password: _, ...safeUser } = user
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser))
    setCurrentUser(safeUser)
    return { ok: true }
  }

  // 登出
  const logout = () => {
    localStorage.removeItem(CURRENT_USER_KEY)
    setCurrentUser(null)
  }

  // 更新用户的椰子余额
  const updateCoconuts = (delta) => {
    if (!currentUser) return
    const users = getUsers()
    const u = users.find(x => x.id === currentUser.id)
    if (!u) return
    u.coconuts = Math.max(0, (u.coconuts || 0) + delta)
    saveUsers(users)
    const { password: _, ...safeUser } = u
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser))
    setCurrentUser(safeUser)
  }

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout, updateCoconuts }}>
      {children}
    </AuthContext.Provider>
  )
}
