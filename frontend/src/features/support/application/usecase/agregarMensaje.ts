import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AgregarMensajeRequestDto } from '../../domain/support.dto'
import type { SupportMessage } from '../../domain/support.types'
import { agregarMensaje as agregarMensajeRequest } from '../../infrastructure/supportApi'

type AgregarMensajeArgs = {
  ticketId: number
  request: AgregarMensajeRequestDto
}

export const agregarMensaje = createAsyncThunk<
  SupportMessage,
  AgregarMensajeArgs,
  { rejectValue: string }
>('soporte/agregarMensaje', async ({ ticketId, request }, { rejectWithValue }) => {
  try {
    return await agregarMensajeRequest(ticketId, request)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al enviar el mensaje.',
    )
  }
})
