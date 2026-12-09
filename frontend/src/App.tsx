import { useDispatch, useSelector } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import type { AppDispatch } from './store'
import type { RootState } from './store'
import { clearStoredAuthToken } from './features/identidad/auth/infrastructure/authTokenStorage'
import { logout } from './features/identidad/auth/store/auth.slice'
import AuthScreen from './features/identidad/auth/presentation/screens/AuthScreen'
import LayoutAdmin from './layout/layoutAdmin'
import LayoutUsuario from './layout/layoutUsuario'
import Dashboard from './features/identidad/usuario/presentation/screens/Dashboard'
import PerfilScreen from './features/identidad/perfil/presentation/screens/PerfilScreen'
import RedScreen from './features/identidad/red/presentation/screens/RedScreen'
import UsuariosScreen from './features/admin/presentation/screens/UsuariosScreen'
import LicenciasScreen from './features/financiera/paquetes/presentation/screens/Licencias'
import RetiroScreen from './features/financiera/retiro/presentation/screens/RetiroScreen'
import FacturaScreen from './features/financiera/factura/presentation/screens/FacturaScreen'
import TransferenciasScreen from './features/financiera/transferencias/presentation/screens/TransferenciasScreens'
import SoporteScreen from './features/support/presentation/screens/SoporteScreen'
import SoporteAdminScreen from './features/admin/support/presentation/screens/SoporteAdminScreen'
import RetiroAdminScreen from './features/admin/financiera/retiro/presentation/screens/RetiroAdminScreen'
import HistorialScreen from './features/historial/presentation/screens/HistorialScreen'
import ConfimacionCompra from './features/admin/presentation/screens/ConfimacionCompra'
import LandingPage from './pages/auth/ladingPage'
import { routes } from './routes'

type AuthView = (typeof routes.auth)[keyof typeof routes.auth]

function AuthenticationRoute({ initialView, sponsorUsername }: {
  initialView: AuthView
  sponsorUsername?: string
}) {
  const navigate = useNavigate()
  const params = useParams()
  const sponsor = sponsorUsername ?? params.inviterUsername

  return (
    <AuthScreen
      key={`${initialView}-${sponsor ?? ''}`}
      initialView={initialView}
      sponsorUsername={sponsor}
      onHome={() => navigate('/', { replace: true })}
      onAuthenticated={(role) =>
        navigate(role === 'ROLE_ADMINISTRADOR' ? '/admin/usuarios' : '/usuario/dashboard', {
          replace: true,
        })
      }
    />
  )
}

function AppRoutes() {
  const dispatch = useDispatch<AppDispatch>()
  const role = useSelector((state: RootState) => state.auth.user?.rol)
  const isAuthenticated = useSelector((state: RootState) => Boolean(state.auth.token))
  const navigate = useNavigate()

  function handleLogout() {
    clearStoredAuthToken()
    dispatch(logout())
    navigate('/', { replace: true })
  }

  return (
    <Routes>
      <Route
        path="/"
        element={<LandingPage onNavigate={(view) => navigate(`/${view}`)} />}
      />
      <Route
        path={`/${routes.auth.login}`}
        element={<AuthenticationRoute initialView={routes.auth.login} />}
      />
      <Route
        path={`/${routes.auth.register}`}
        element={<AuthenticationRoute initialView={routes.auth.register} />}
      />
      <Route
        path={`/${routes.auth.forgotPassword}`}
        element={<AuthenticationRoute initialView={routes.auth.forgotPassword} />}
      />
      <Route
        path="/usuario"
        element={
          isAuthenticated
            ? <LayoutUsuario onLogout={handleLogout} />
            : <Navigate to="/" replace />
        }
      >
        <Route index element={<Navigate to={routes.usuario.dashboard} replace />} />
        <Route path={routes.usuario.dashboard} element={<Dashboard />} />
        <Route path={routes.usuario.perfil} element={<PerfilScreen />} />
        <Route path={routes.usuario.red} element={<RedScreen />} />
        <Route path={routes.usuario.licencias} element={<LicenciasScreen />} />
        <Route path={routes.usuario.retiro} element={<RetiroScreen />} />
        <Route path={routes.usuario.facturas} element={<FacturaScreen />} />
        <Route path={routes.usuario.transferencias} element={<TransferenciasScreen />} />
        <Route path={routes.usuario.soporte} element={<SoporteScreen />} />
        <Route path={routes.usuario.historial} element={<HistorialScreen />} />
      </Route>
      <Route
        path="/admin"
        element={
          role === 'ROLE_ADMINISTRADOR' ? (
            <LayoutAdmin onLogout={handleLogout} />
          ) : (
            <Navigate to="/usuario/perfil" replace />
          )
        }
      >
        <Route index element={<Navigate to={routes.admin.usuarios} replace />} />
        <Route path={routes.admin.usuarios} element={<UsuariosScreen />} />
        <Route path={routes.admin.pagos} element={<ConfimacionCompra />} />
        <Route path={routes.admin.soporte} element={<SoporteAdminScreen />} />
        <Route path={routes.admin.retiros} element={<RetiroAdminScreen />} />
      </Route>
      <Route
        path="/:inviterUsername"
        element={<AuthenticationRoute initialView={routes.auth.register} />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
