import {
  type FetchBaseQueryError,
  type FetchBaseQueryMeta,
  type QueryReturnValue
} from '@reduxjs/toolkit/query'
import { showErrorToastUtil } from '@/common/utils'

export type ExtensionsError = {
  data: {
    extensions?: { key?: string; message?: string }[]
  }
}

const DEFAULT_ERROR = 'Что-то пошло не так. Попробуйте ещё раз'

/** Перевод ошибок сервера, которые может увидеть пользователь */
const SERVER_ERRORS: Record<string, string> = {
  'A user with this email is already registered': 'Пользователь с такой почтой уже зарегистрирован',
  'You must accept the demo app terms': 'Подтвердите, что ознакомились с условиями',
  'User not found': 'Пользователь не найден',
  'Invalid user id': 'Пользователь не найден',
  'Invalid target user': 'Пользователь не найден',
  'Friend request not found': 'Заявка в друзья не найдена',
  'You are not a member of this chat': 'Вы не участник этого чата',
  'File is required': 'Файл не выбран',
  'No files provided': 'Файл не выбран',
  'File size is too large': 'Файл слишком большой',
  'Error uploading image to S3': 'Не удалось загрузить изображение',
  'Failed to upload image': 'Не удалось загрузить изображение',
  'Photo not found': 'Фото не найдено',
  'Comment cannot be empty': 'Комментарий не может быть пустым',
  'Post not found': 'Пост не найден',
  'Content is required': 'Введите текст записи',
  'Post id and content are required': 'Введите текст записи',
  'You can only delete your own posts': 'Удалять можно только свои посты',
  'You can only edit your own posts': 'Редактировать можно только свои посты'
}

/** Сервер кладёт текст ошибки в `message` или `error`; незнакомый нерусский текст не показываем */
const getErrorText = (data: unknown): string => {
  const { message, error } = (data ?? {}) as { message?: unknown; error?: unknown }
  const text = message ?? error

  if (typeof text !== 'string') return DEFAULT_ERROR

  return SERVER_ERRORS[text] ?? (/[а-яё]/i.test(text) ? text : DEFAULT_ERROR)
}

export const handleError = (result: QueryReturnValue<unknown, FetchBaseQueryError, FetchBaseQueryMeta>) => {
  if (result.error) {
    const extensionsError = (result.error as ExtensionsError)?.data?.extensions

    if (result.error.status === 401 || extensionsError?.length) return

    showErrorToastUtil(getErrorText(result.error.data))
  }
}
