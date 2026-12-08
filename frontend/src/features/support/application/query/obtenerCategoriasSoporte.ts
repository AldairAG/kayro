import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../store'
import type { SupportCategory } from '../../domain/support.types'
import { obtenerCategoriasSoporte as obtenerCategoriasRequest } from '../../infrastructure/supportApi'

export const obtenerCategoriasSoporte = createAsyncThunk<
  SupportCategory[],
  void,
  { rejectValue: string; state: RootState }
>('soporte/obtenerCategorias', async (_, { rejectWithValue }) => {
  try {
    return await obtenerCategoriasRequest()
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al cargar las categorías.',
    )
  }
}, {
  condition: (_, { getState }) => getState().soporte.categoriesStatus !== 'loading',
})
