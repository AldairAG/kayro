import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SolicitudCompraAdmin } from '../../domain/solicitudCompraPaquete.types'
import { aprobarSolicitud } from '../../infrastructure/solicitudCompraPaqueteAdminApi'

export const aprobarSolicitudCompraPaquete = createAsyncThunk<
  SolicitudCompraAdmin,
  number,
  { rejectValue: string }
>('adminSolicitudes/aprobar', async (solicitudId, { rejectWithValue }) => {
  try {
    return await aprobarSolicitud(solicitudId)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'No se pudo aprobar la solicitud. Inténtalo de nuevo.',
    )
  }
})
