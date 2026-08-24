import { z } from 'zod'

export const AppointmentStatusSchema = z.enum([
  'scheduled',
  'confirmed',
  'checked_in',
  'in_progress',
  'completed',
  'cancelled',
  'no_show',
])

export type AppointmentStatus = z.infer<typeof AppointmentStatusSchema>

export const AppointmentSchema = z.object({
  id: z.string().uuid().optional(),
  patientId: z.string().uuid('Patient is required'),
  doctorId: z.string().uuid('Doctor is required'),
  startTime: z.string().datetime({ message: 'Start time is required' }),
  endTime: z.string().datetime({ message: 'End time is required' }),
  status: AppointmentStatusSchema.default('scheduled'),
  reason: z.string().max(500).optional().or(z.literal('')),
  notes: z.string().max(2000).optional().or(z.literal('')),
  location: z.string().max(200).optional().or(z.literal('')),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
})

export type Appointment = z.infer<typeof AppointmentSchema>
export type CreateAppointmentInput = z.infer<typeof AppointmentSchema>
export type UpdateAppointmentInput = Partial<CreateAppointmentInput> & { id: string }

/** Enriched view returned by list endpoints */
export interface AppointmentWithDetails extends Appointment {
  patientName?: string
  doctorName?: string
  specialty?: string
}
