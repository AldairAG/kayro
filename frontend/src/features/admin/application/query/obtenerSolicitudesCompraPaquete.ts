import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SolicitudesPage } from '../../domain/solicitudCompraPaquete.types'
import { obtenerSolicitudes } from '../../infrastructure/solicitudCompraPaqueteAdminApi'

export type ObtenerSolicitudesArgs = {
  pagina: number
  tamanio: number
}

export const obtenerSolicitudesCompraPaquete = createAsyncThunk<
  SolicitudesPage,
  ObtenerSolicitudesArgs,
  { rejectValue: string }
>('adminSolicitudes/obtener', async ({ pagina, tamanio }, { rejectWithValue }) => {
  try {
    return await obtenerSolicitudes(pagina, tamanio)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al cargar las solicitudes.',
    )
  }
})
