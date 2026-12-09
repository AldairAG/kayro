export const routes = {
  home: 'landing',
  auth: {
    login: 'login',
    register: 'register',
    forgotPassword: 'forgot-password',
  },
  usuario: {
    dashboard: 'dashboard',
    perfil: 'perfil',
    red: 'red',
    licencias: 'licencias',
    retiro: 'retiro',
    facturas: 'facturas',
    transferencias: 'transferencias',
    soporte: 'soporte',
    historial: 'historial',
  },
  admin: {
    usuarios: 'usuarios',
    pagos: 'pagos',
    soporte: 'soporte',
    retiros: 'retiros',
  },
} as const