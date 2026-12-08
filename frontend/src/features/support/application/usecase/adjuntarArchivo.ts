import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SupportAttachmentDownload } from '../../domain/support.types'
import { adjuntarArchivo as adjuntarArchivoRequest, descargarArchivoSoporte } from '../../infrastructure/supportApi'
import type { SupportAttachment } from '../../domain/support.types'

type AdjuntarArchivoArgs = {
  messageId: number
  file: File
}

type DescargarArchivoArgs = {
  fileUrl: string
  fileName: string
}

export const adjuntarArchivo = createAsyncThunk<
  SupportAttachment,
  AdjuntarArchivoArgs,
  { rejectValue: string }
>('soporte/adjuntarArchivo', async ({ messageId, file }, { rejectWithValue }) => {
  try {
    return await adjuntarArchivoRequest(messageId, file)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al adjuntar el archivo.',
    )
  }
})

export const descargarAdjunto = createAsyncThunk<
  SupportAttachmentDownload,
  DescargarArchivoArgs,
  { rejectValue: string }
>('soporte/descargarAdjunto', async ({ fileUrl, fileName }, { rejectWithValue }) => {
  try {
    const blob = await descargarArchivoSoporte(fileUrl)
    return { fileName, objectUrl: URL.createObjectURL(blob) }
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al descargar el archivo.',
    )
  }
})
