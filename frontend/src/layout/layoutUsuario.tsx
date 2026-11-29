import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Header from '../components/nav/header'
import SidebarUsuario from '../components/nav/sidebarUsuario'
import { routes } from '../routes'

type UsuarioView = (typeof routes.usuario)[keyof typeof routes.usuario]

type LayoutUsuarioProps = {
  onLogout: () => void
}

function LayoutUsuario({ onLogout }: LayoutUsuarioProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const activeView: UsuarioView =
    location.pathname.endsWith(`/${routes.usuario.red}`)
      ? routes.usuario.red
      : location.pathname.endsWith(`/${routes.usuario.licencias}`)
        ? routes.usuario.licencias
        : routes.usuario.perfil

  return (
    <div className="min-h-screen bg-(--surface)">
      <Header onLogout={onLogout} />
      <div className="flex w-full flex-col md:min-h-[calc(100vh-4.5rem)] md:flex-row">
        <SidebarUsuario
          activeView={activeView}
          collapsed={sidebarCollapsed}
          onNavigate={(view) => navigate(view, { relative: 'route' })}
          onToggle={() => setSidebarCollapsed((collapsed) => !collapsed)}
        />
        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default LayoutUsuario