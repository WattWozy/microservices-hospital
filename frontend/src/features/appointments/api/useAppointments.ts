import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import type {
  Appointment,
  AppointmentWithDetails,
  CreateAppointmentInput,
  UpdateAppointmentInput,
} from '../types'
import type { PaginatedResponse } from '@/types'

const APPOINTMENTS_KEY = ['appointments'] as const

export interface AppointmentsQueryParams {
  page?: number
  pageSize?: number
  doctorId?: string
  patientId?: string
  status?: string
  from?: string // ISO date
  to?: string
}

async function fetchAppointments(
  params: AppointmentsQueryParams = {},
): Promise<PaginatedResponse<AppointmentWithDetails>> {
  const { data } = await apiClient.get<PaginatedResponse<AppointmentWithDetails>>('/appointments', {
    params,
  })
  return data
}

async function fetchAppointment(id: string): Promise<AppointmentWithDetails> {
  const { data } = await apiClient.get<AppointmentWithDetails>(`/appointments/${id}`)
  return data
}

async function createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
  const { data } = await apiClient.post<Appointment>('/appointments', input)
  return data
}

async function updateAppointment({ id, ...input }: UpdateAppointmentInput): Promise<Appointment> {
  const { data } = await apiClient.patch<Appointment>(`/appointments/${id}`, input)
  return data
}

async function deleteAppointment(id: string): Promise<void> {
  await apiClient.delete(`/appointments/${id}`)
}

export function useAppointments(params: AppointmentsQueryParams = {}) {
  return useQuery({
    queryKey: [...APPOINTMENTS_KEY, params],
    queryFn: () => fetchAppointments(params),
    placeholderData: (prev) => prev,
  })
}

export function useAppointment(id: string | undefined) {
  return useQuery({
    queryKey: [...APPOINTMENTS_KEY, id],
    queryFn: () => fetchAppointment(id!),
    enabled: !!id,
  })
}

export function useCreateAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY })
    },
  })
}

export function useUpdateAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateAppointment,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY })
      queryClient.setQueryData([...APPOINTMENTS_KEY, data.id], data)
    },
  })
}

export function useDeleteAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY })
    },
  })
}
