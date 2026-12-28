'use client'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import type { TSignUpFormValues } from '@/features/auth/ui/sign-up-form/types'

export const signUpSchema = z
  .object({
    name: z.string().min(2, 'Имя должно содержать не менее 2 символов'),
    email: z.string().email({ message: 'Введите корректный адрес почты' }),
    password: z.string().min(6, 'Пароль должен содержать не менее 6 символов'),
    confirmPassword: z.string(),
    // Без согласия с условиями демо-приложения регистрация невозможна
    acceptDemo: z.literal(true, { message: 'Подтвердите, что ознакомились с условиями' })
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
    // Сравниваем пароли, даже если остальные поля ещё не заполнены
    when: () => true
  })

export const useSignUpForm = () =>
  useForm<TSignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptDemo: false as unknown as true
    },
    mode: 'onTouched',
    reValidateMode: 'onChange'
  })
