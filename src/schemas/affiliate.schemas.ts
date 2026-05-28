import { z } from 'zod'

export const affiliateSchema = z.object({
  nombre: z.string().min(1, 'El nombre es requerido').max(255, 'Máximo 255 caracteres'),
  fechaNacimiento: z.coerce.date({ error: 'Fecha de nacimiento inválida' }),
})

export type AffiliateInput = z.infer<typeof affiliateSchema>

