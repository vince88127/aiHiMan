import React, { useState } from 'react'
import TopNav from './components/TopNav'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import AiDramaWorkflow from './components/ai-drama/AiDramaWorkflow'
import AuthPage from './components/auth/AuthPage'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ProjectsProvider } from './context/ProjectsContext'

// 内层组件：登录拦截 + 页面路由
function AppInner() {
  const { currentUser, logout } = useAuth()
  const [currentPage, setCurrentPage] = useState('home')
  // 当前主视图：home | drama
  const [mainView, setMainView] = useState('home')
  // 工作流当前编辑的项目（新建时 null，从"我的项目"进入时为具体项目）
  const [workflowContext, setWorkflowContext] = useState({ projectId: null, dramaType: '真人剧' })

  const [afterLogin, setAfterLogin] = useState(null)

  const requireLogin = (action) => {
    if (currentUser) {
      action()
    } else {
      setAfterLogin(() => action)
    }
  }

  const finishLogin = () => {
    afterLogin()
    setAfterLogin(null)
  }

  const navigate = (page) => {
    if (page === 'myproject' || page === 'material') {
      requireLogin(() => setCurrentPage(page))
    } else {
      setCurrentPage(page)
    }
  }

  const signOut = () => {
    logout()
    setCurrentPage('home')
    setMainView('home')
  }

  if (afterLogin && !currentUser) {
    return <AuthPage onSuccess={finishLogin} onCancel={() => setAfterLogin(null)} />
  }

  // 新建项目：从首页点击剧种卡片
  const openNewDrama = (type) => {
    setWorkflowContext({ projectId: null, dramaType: type })
    setMainView('drama')
  }

  // 打开已有项目：从"我的项目"点击
  const openExistingProject = (project) => {
    setWorkflowContext({ projectId: project.id, dramaType: project.type })
    setMainView('drama')
  }

  // 如果在工作流中，独立整页布局
  if (mainView === 'drama') {
    return (
      <AiDramaWorkflow
        key={workflowContext.projectId || 'new'}
        projectId={workflowContext.projectId}
        dramaType={workflowContext.dramaType}
        onExit={() => setMainView('home')}
      />
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <TopNav onLogin={() => requireLogin(() => {})} onLogout={signOut} />
      <div className="flex">
        <Sidebar currentPage={currentPage} setCurrentPage={navigate} />
        <MainContent
          currentPage={currentPage}
          onOpenDrama={(type) => requireLogin(() => openNewDrama(type))}
          onOpenProject={openExistingProject}
        />
      </div>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <ProjectsProvider>
        <AppInner />
      </ProjectsProvider>
    </AuthProvider>
  )
}

export default App
