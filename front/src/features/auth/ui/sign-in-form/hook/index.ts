'use client'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import type { TSignInFormValues } from '@/features/auth/ui/sign-in-form/types'

export const signInSchema = z.object({
  email: z.string().email({ message: 'Введите корректный адрес почты' }),
  password: z.string().min(3, 'Пароль должен содержать не менее 3 символов')
})

export const useSignInForm = () =>
  useForm<TSignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  })
