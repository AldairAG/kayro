import type { TipoPaquete } from './solicitudCompraPaquete.dto'

export type ParticipationPack = {
  id: string
  tipoPaquete: TipoPaquete
  name: string
  description: string
  price: number
  benefits: string[]
  available: boolean
  featured?: boolean
}

export const participationPacks: ParticipationPack[] = [
  {
    id: 'pack-300',
    tipoPaquete: 'TIPO1',
    name: 'Pack 300',
    description: 'Participaciones para iniciar tu actividad.',
    price: 300,
    benefits: ['300 participaciones', 'Acceso a la plataforma', 'Soporte estándar'],
    available: true,
  },
  {
    id: 'pack-700',
    tipoPaquete: 'TIPO2',
    name: 'Pack 700',
    description: 'Más participaciones para impulsar tu actividad.',
    price: 700,
    benefits: ['700 participaciones', 'Acceso a la plataforma', 'Soporte estándar'],
    available: true,
  },
  {
    id: 'pack-1200',
    tipoPaquete: 'TIPO3',
    name: 'Pack 1,200',
    description: 'Un paquete ampliado para seguir creciendo.',
    price: 1200,
    benefits: ['1,200 participaciones', 'Acceso a la plataforma', 'Soporte estándar'],
    available: true,
  },
  {
    id: 'pack-3000',
    tipoPaquete: 'TIPO4',
    name: 'Pack 3,000',
    description: 'Una opción avanzada para mayor alcance.',
    price: 3000,
    benefits: ['3,000 participaciones', 'Acceso a la plataforma', 'Soporte prioritario'],
    available: true,
    featured: true,
  },
  {
    id: 'pack-10000',
    tipoPaquete: 'TIPO5',
    name: 'Pack 10,000',
    description: 'Participaciones para equipos y comunidades.',
    price: 10000,
    benefits: ['10,000 participaciones', 'Acceso a la plataforma', 'Soporte prioritario'],
    available: true,
  },
  {
    id: 'pack-30000',
    tipoPaquete: 'TIPO6',
    name: 'Pack 30,000',
    description: 'El pack más completo para máximo alcance.',
    price: 30000,
    benefits: ['30,000 participaciones', 'Acceso a la plataforma', 'Atención preferente'],
    available: true,
  },
]

export function packNameByTipo(tipoPaquete: TipoPaquete | null | undefined): string | null {
  return participationPacks.find((pack) => pack.tipoPaquete === tipoPaquete)?.name ?? null
}
