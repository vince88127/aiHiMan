import React, { createContext, useContext, useState, useEffect, useRef } from 'react'
import { useProjects } from './ProjectsContext'

// 创建 Context 用于在各个步骤间共享数据
const DramaContext = createContext()

export const useDrama = () => {
  const ctx = useContext(DramaContext)
  if (!ctx) throw new Error('useDrama must be used within DramaProvider')
  return ctx
}

// DramaProvider 接受 projectId（编辑已有项目）或 dramaType（新建项目时传入初始类型）
export const DramaProvider = ({ children, projectId = null, dramaType = '真人剧' }) => {
  const { getProject, updateProject, consumeAndAddAsset, createProject: createProj } = useProjects()
  // 初始加载的项目（如果传入 projectId）
  const existing = projectId ? getProject(projectId) : null
  // 步骤1：项目配置
  const [projectConfig, setProjectConfig] = useState(existing?.config || {
    name: existing?.name || '',
    videoRatio: '9:16',
    createMode: 'multi', // 多参生视频
    imageModel: '即梦4.0',
    videoModel: 'seedance2.0',
    videoStyle: '古风写实',
  })

  // 步骤2：剧本
  const [script, setScript] = useState(existing?.script || {
    mode: 'novel', // novel | script
    content: '',
    episodes: 22
  })

  // 步骤3：智能分集（每一集的内容）
  const [episodes, setEpisodes] = useState(existing?.episodes || [])
  const [currentEpisode, setCurrentEpisode] = useState(0)

  // 步骤4：角色与配音
  const [characters, setCharacters] = useState(existing?.characters || [])
  const [narrator, setNarrator] = useState({ name: '冷酷哥哥', gender: '男', age: '青年' })

  // 步骤5：智能分镜（每一集的分镜：道具、场景、分镜列表）
  const [storyboards, setStoryboards] = useState(existing?.storyboards || [])

  // 步骤6：分镜图生成的视频
  const [shotVideos, setShotVideos] = useState(existing?.shotVideos || {}) // { '1-1': { videoUrl, history: [] } }

  // 步骤7：成片
  const [finalSettings, setFinalSettings] = useState(existing?.finalSettings || {
    cover: null,
    coverTitle: '',
    subtitleStyle: 0,
    bgMusic: null,
    bgMusicVolume: 15
  })

  // 当前在哪一步（如果是已有项目，从它的进度开始；新建则从第1步）
  const [currentStep, setCurrentStep] = useState(existing?.currentStep || 1)

  // 项目元信息
  const [projectMeta, setProjectMeta] = useState({
    id: existing?.id || '',
    createdAt: existing?.createdAt ? formatDate(existing.createdAt) : null,
    type: existing?.type || dramaType
  })

  // 实际当前项目ID（新建时在 Step1 会赋值）
  const [activeProjectId, setActiveProjectId] = useState(projectId || null)

  // 每当状态改变时，自动保存到项目（需要已有 activeProjectId）
  // 用 ref 避免首次触发
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    if (!activeProjectId) return
    updateProject(activeProjectId, {
      config: projectConfig,
      name: projectConfig.name,
      script,
      episodes,
      characters,
      storyboards,
      shotVideos,
      finalSettings,
      currentStep
    })
  }, [projectConfig, script, episodes, characters, storyboards, shotVideos, finalSettings, currentStep, activeProjectId])

  // 创建新项目（在 Step1 点击开始创作时调用）
  const createNewProject = (config) => {
    const proj = createProj({ name: config.name, type: dramaType, config })
    setActiveProjectId(proj.id)
    setProjectMeta({ id: proj.id, createdAt: formatDate(proj.createdAt), type: proj.type })
    return proj
  }

  // 向当前项目记录一条消耗的素材（同时扊扣椰子）
  const consume = (cost, asset) => {
    if (!activeProjectId) return
    consumeAndAddAsset(activeProjectId, cost, asset)
  }

  const value = {
    projectConfig, setProjectConfig,
    script, setScript,
    episodes, setEpisodes,
    currentEpisode, setCurrentEpisode,
    characters, setCharacters,
    narrator, setNarrator,
    storyboards, setStoryboards,
    shotVideos, setShotVideos,
    finalSettings, setFinalSettings,
    currentStep, setCurrentStep,
    projectMeta, setProjectMeta,
    activeProjectId,
    dramaType: projectMeta.type || dramaType,
    createNewProject,
    consume,
  }

  return <DramaContext.Provider value={value}>{children}</DramaContext.Provider>
}

// 格式化时间为 yyyy-MM-dd HH:mm:ss
function formatDate(iso) {
  try {
    const d = new Date(iso)
    const pad = (n) => String(n).padStart(2, '0')
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  } catch { return '' }
}
