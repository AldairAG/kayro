import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Header from '../components/nav/header'
import SidebarAdmin from '../components/nav/sidebarAdmin'
import { routes } from '../routes'

type AdminView = (typeof routes.admin)[keyof typeof routes.admin]
type LayoutAdminProps = {
  onLogout: () => void
}

function LayoutAdmin({ onLogout }: LayoutAdminProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const activeView: AdminView = location.pathname.endsWith(`/${routes.admin.retiros}`)
    ? routes.admin.retiros
    : location.pathname.endsWith(`/${routes.admin.soporte}`)
      ? routes.admin.soporte
      : location.pathname.endsWith(`/${routes.admin.pagos}`)
        ? routes.admin.pagos
        : routes.admin.usuarios

  return (
    <div className="min-h-screen bg-(--surface)">
      <Header onLogout={onLogout} />
      <div className="flex w-full flex-col md:min-h-[calc(100vh-4.5rem)] md:flex-row">
        <SidebarAdmin
          activeView={activeView}
          collapsed={sidebarCollapsed}
          onNavigateToUsers={() => navigate(routes.admin.usuarios, { relative: 'route' })}
          onNavigateToPayments={() => navigate(routes.admin.pagos, { relative: 'route' })}
          onNavigateToSupport={() => navigate(routes.admin.soporte, { relative: 'route' })}
          onNavigateToWithdrawals={() => navigate(routes.admin.retiros, { relative: 'route' })}
          onToggle={() => setSidebarCollapsed((collapsed) => !collapsed)}
        />
        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default LayoutAdmin