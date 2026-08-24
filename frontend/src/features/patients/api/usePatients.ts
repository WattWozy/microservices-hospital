import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import type { Patient, CreatePatientInput, UpdatePatientInput } from '../types'
import type { PaginatedResponse } from '@/types'

const PATIENTS_KEY = ['patients'] as const

export interface PatientsQueryParams {
  page?: number
  pageSize?: number
  search?: string
  isActive?: boolean
}

async function fetchPatients(params: PatientsQueryParams = {}): Promise<PaginatedResponse<Patient>> {
  const { data } = await apiClient.get<PaginatedResponse<Patient>>('/patients', { params })
  return data
}

async function fetchPatient(id: string): Promise<Patient> {
  const { data } = await apiClient.get<Patient>(`/patients/${id}`)
  return data
}

async function createPatient(input: CreatePatientInput): Promise<Patient> {
  const { data } = await apiClient.post<Patient>('/patients', input)
  return data
}

async function updatePatient({ id, ...input }: UpdatePatientInput): Promise<Patient> {
  const { data } = await apiClient.patch<Patient>(`/patients/${id}`, input)
  return data
}

async function deletePatient(id: string): Promise<void> {
  await apiClient.delete(`/patients/${id}`)
}

export function usePatients(params: PatientsQueryParams = {}) {
  return useQuery({
    queryKey: [...PATIENTS_KEY, params],
    queryFn: () => fetchPatients(params),
    placeholderData: (prev) => prev,
  })
}

export function usePatient(id: string | undefined) {
  return useQuery({
    queryKey: [...PATIENTS_KEY, id],
    queryFn: () => fetchPatient(id!),
    enabled: !!id,
  })
}

export function useCreatePatient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createPatient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PATIENTS_KEY })
    },
  })
}

export function useUpdatePatient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updatePatient,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: PATIENTS_KEY })
      queryClient.setQueryData([...PATIENTS_KEY, data.id], data)
    },
  })
}

export function useDeletePatient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deletePatient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PATIENTS_KEY })
    },
  })
}
