import { z } from 'zod'

export const PatientSchema = z.object({
  id: z.string().uuid().optional(),
  firstName: z.string().min(1, 'First name is required').max(80),
  lastName: z.string().min(1, 'Last name is required').max(80),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  phone: z.string().min(7).max(20).optional().or(z.literal('')),
  dateOfBirth: z.string().min(1, 'Date of birth is required'), // ISO date
  gender: z.enum(['male', 'female', 'other', 'unknown']),
  mrn: z.string().min(3, 'MRN is required'), // Medical Record Number
  address: z
    .object({
      street: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      zip: z.string().optional(),
      country: z.string().default('US'),
    })
    .optional(),
  isActive: z.boolean().default(true),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
})

export type Patient = z.infer<typeof PatientSchema>
export type CreatePatientInput = z.infer<typeof PatientSchema>
export type UpdatePatientInput = Partial<CreatePatientInput> & { id: string }
