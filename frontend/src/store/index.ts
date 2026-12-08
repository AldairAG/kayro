import { configureStore } from '@reduxjs/toolkit'
import { apiBase } from '../app/api/apiBase'
import authReducer from '../features/identidad/auth/store/auth.slice'
import perfilReducer from '../features/identidad/perfil/store/perfil.slice'
import redReducer from '../features/identidad/red/store/red.slice'
import usuarioReducer from '../features/identidad/usuario/store/usuario.slice'
import paquetesReducer from '../features/financiera/paquetes/store/paquetes.slice'
import retiroReducer from '../features/financiera/retiro/store/retiro.slice'
import facturaReducer from '../features/financiera/factura/store/factura.slice'
import transferenciasReducer from '../features/financiera/transferencias/store/transferencias.slice'
import supportReducer from '../features/support/store/support.slice'
import historialReducer from '../features/historial/store/historial.slice'
import adminSolicitudesReducer from '../features/admin/store/adminSolicitudes.slice'
import adminSoporteReducer from '../features/admin/support/store/adminSoporte.slice'
import adminRetirosReducer from '../features/admin/financiera/retiro/store/adminRetiros.slice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    perfil: perfilReducer,
    red: redReducer,
    usuario: usuarioReducer,
    paquetes: paquetesReducer,
    retiro: retiroReducer,
    facturas: facturaReducer,
    transferencias: transferenciasReducer,
    soporte: supportReducer,
    historial: historialReducer,
    adminSolicitudes: adminSolicitudesReducer,
    adminSoporte: adminSoporteReducer,
    adminRetiros: adminRetirosReducer,
  },
})

apiBase.setStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
