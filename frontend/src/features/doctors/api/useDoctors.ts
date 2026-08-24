import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import type { Doctor, CreateDoctorInput, UpdateDoctorInput } from '../types'
import type { PaginatedResponse } from '@/types'

const DOCTORS_KEY = ['doctors'] as const

export interface DoctorsQueryParams {
  page?: number
  pageSize?: number
  search?: string
  specialty?: string
  isActive?: boolean
}

async function fetchDoctors(params: DoctorsQueryParams = {}): Promise<PaginatedResponse<Doctor>> {
  const { data } = await apiClient.get<PaginatedResponse<Doctor>>('/doctors', { params })
  return data
}

async function fetchDoctor(id: string): Promise<Doctor> {
  const { data } = await apiClient.get<Doctor>(`/doctors/${id}`)
  return data
}

async function createDoctor(input: CreateDoctorInput): Promise<Doctor> {
  const { data } = await apiClient.post<Doctor>('/doctors', input)
  return data
}

async function updateDoctor({ id, ...input }: UpdateDoctorInput): Promise<Doctor> {
  const { data } = await apiClient.patch<Doctor>(`/doctors/${id}`, input)
  return data
}

async function deleteDoctor(id: string): Promise<void> {
  await apiClient.delete(`/doctors/${id}`)
}

/** List doctors with caching, pagination & filters */
export function useDoctors(params: DoctorsQueryParams = {}) {
  return useQuery({
    queryKey: [...DOCTORS_KEY, params],
    queryFn: () => fetchDoctors(params),
    placeholderData: (prev) => prev,
  })
}

/** Single doctor by id */
export function useDoctor(id: string | undefined) {
  return useQuery({
    queryKey: [...DOCTORS_KEY, id],
    queryFn: () => fetchDoctor(id!),
    enabled: !!id,
  })
}

/** Create mutation – invalidates list on success */
export function useCreateDoctor() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createDoctor,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTORS_KEY })
    },
  })
}

/** Update mutation */
export function useUpdateDoctor() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateDoctor,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: DOCTORS_KEY })
      queryClient.setQueryData([...DOCTORS_KEY, data.id], data)
    },
  })
}

/** Soft / hard delete */
export function useDeleteDoctor() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteDoctor,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTORS_KEY })
    },
  })
}
