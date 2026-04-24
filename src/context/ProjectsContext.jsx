import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'

// 项目持久化：localStorage key 按用户隔离
// 每个项目结构：
// {
//   id, userId, name, type('真人剧'|'漫剧'|'海外剧'),
//   createdAt, updatedAt,
//   currentStep,  // 当前在七步中的哪一步
//   config, script, episodes, characters, storyboards, shotVideos, finalSettings,
//   assetCount,   // 消耗过算力的素材数量
//   coconutsCost, // 该项目已消耗的椰子
//   assets: [{ type: 'script'|'character'|'shot'|'final', ...数据 }]  // 素材记录
// }
const ProjectsContext = createContext()

export const useProjects = () => {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider')
  return ctx
}

const getProjectsKey = (userId) => `haiman_projects_${userId}`

export const ProjectsProvider = ({ children }) => {
  const { currentUser, updateCoconuts } = useAuth()
  const [projects, setProjects] = useState([])

  // 加载当前用户的项目列表
  useEffect(() => {
    if (!currentUser) {
      setProjects([])
      return
    }
    try {
      const data = JSON.parse(localStorage.getItem(getProjectsKey(currentUser.id)) || '[]')
      setProjects(data)
    } catch { setProjects([]) }
  }, [currentUser])

  // 保存全部项目到 localStorage
  const saveAll = useCallback((list) => {
    if (!currentUser) return
    localStorage.setItem(getProjectsKey(currentUser.id), JSON.stringify(list))
    setProjects(list)
  }, [currentUser])

  // 创建项目
  const createProject = (data) => {
    const now = new Date().toISOString()
    const proj = {
      id: 'P' + Date.now(),
      userId: currentUser.id,
      name: data.name || '未命名项目',
      type: data.type || '真人剧', // 真人剧 / 漫剧 / 海外剧
      createdAt: now,
      updatedAt: now,
      currentStep: 2, // 创建后即进入第2步
      config: data.config || {},
      script: { mode: 'novel', content: '', episodes: 22 },
      episodes: [],
      characters: [],
      storyboards: [],
      shotVideos: {},
      finalSettings: { cover: null, coverTitle: '', subtitleStyle: 0, bgMusic: null, bgMusicVolume: 15 },
      assetCount: 0,
      coconutsCost: 0,
      assets: []
    }
    const next = [proj, ...projects]
    saveAll(next)
    return proj
  }

  // 更新项目（合并字段）
  const updateProject = (id, patch) => {
    const next = projects.map(p => p.id === id
      ? { ...p, ...patch, updatedAt: new Date().toISOString() }
      : p)
    saveAll(next)
  }

  // 删除项目
  const deleteProject = (id) => {
    saveAll(projects.filter(p => p.id !== id))
  }

  // 消耗椰子并添加素材记录
  // type: 'script' | 'character' | 'shot' | 'final'
  const consumeAndAddAsset = (projectId, cost, asset) => {
    const p = projects.find(x => x.id === projectId)
    if (!p) return
    const newAsset = { id: 'A' + Date.now() + Math.random().toString(16).slice(2, 6), ...asset, createdAt: new Date().toISOString() }
    updateProject(projectId, {
      coconutsCost: (p.coconutsCost || 0) + cost,
      assetCount: (p.assetCount || 0) + 1,
      assets: [...(p.assets || []), newAsset]
    })
    // 同步扣减用户椰子
    if (cost > 0) updateCoconuts(-cost)
  }

  // 获取单个项目
  const getProject = (id) => projects.find(p => p.id === id)

  // 跨所有项目聚合素材（给我的素材页面用）
  const getAllAssets = () => {
    const all = []
    projects.forEach(p => {
      (p.assets || []).forEach(a => {
        all.push({ ...a, projectId: p.id, projectName: p.name })
      })
    })
    return all.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
  }

  // 获取项目封面：随机选一张已生成的图片，否则默认图
  const getProjectCover = (p) => {
    if (!p) return null
    const images = []
    // 收集所有可用图片：分镜视频、角色图
    Object.values(p.shotVideos || {}).forEach(v => { if (v?.current) images.push(v.current) })
    ;(p.characters || []).forEach(c => { if (c.image) images.push(c.image) })
    if (images.length === 0) return null
    // 返回随机一张
    return images[Math.floor(Math.random() * images.length)]
  }

  return (
    <ProjectsContext.Provider value={{
      projects,
      createProject,
      updateProject,
      deleteProject,
      getProject,
      getAllAssets,
      consumeAndAddAsset,
      getProjectCover
    }}>
      {children}
    </ProjectsContext.Provider>
  )
}
