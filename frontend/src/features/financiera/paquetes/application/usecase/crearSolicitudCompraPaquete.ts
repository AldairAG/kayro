import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SolicitudCompraPaqueteRequestDto } from '../../domain/solicitudCompraPaquete.dto'
import type { SolicitudCompraPaquete } from '../../domain/solicitudCompraPaquete.types'
import { crearSolicitud } from '../../infrastructure/solicitudCompraPaqueteApi'

export const crearSolicitudCompraPaquete = createAsyncThunk<
  SolicitudCompraPaquete,
  SolicitudCompraPaqueteRequestDto,
  { rejectValue: string }
>('paquetes/crearSolicitud', async (request, { rejectWithValue }) => {
  try {
    return await crearSolicitud(request)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al crear la solicitud.',
    )
  }
})
