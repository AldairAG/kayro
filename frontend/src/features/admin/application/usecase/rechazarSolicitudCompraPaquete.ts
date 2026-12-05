import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SolicitudCompraAdmin } from '../../domain/solicitudCompraPaquete.types'
import { rechazarSolicitud } from '../../infrastructure/solicitudCompraPaqueteAdminApi'

export const rechazarSolicitudCompraPaquete = createAsyncThunk<
  SolicitudCompraAdmin,
  number,
  { rejectValue: string }
>('adminSolicitudes/rechazar', async (solicitudId, { rejectWithValue }) => {
  try {
    return await rechazarSolicitud(solicitudId)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'No se pudo rechazar la solicitud. Inténtalo de nuevo.',
    )
  }
})
