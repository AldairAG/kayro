import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SolicitudCompraPaquete } from '../../domain/solicitudCompraPaquete.types'
import { obtenerMisSolicitudes as obtenerMisSolicitudesRequest } from '../../infrastructure/solicitudCompraPaqueteApi'

export const obtenerMisSolicitudes = createAsyncThunk<
  SolicitudCompraPaquete[],
  void,
  { rejectValue: string }
>('paquetes/obtenerMisSolicitudes', async (_, { rejectWithValue }) => {
  try {
    return await obtenerMisSolicitudesRequest()
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al cargar tus solicitudes.',
    )
  }
})
