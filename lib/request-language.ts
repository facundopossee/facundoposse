import { headers } from 'next/headers'
import type { Lang } from './i18n'

export async function requestLanguage(): Promise<Lang> {
  return (await headers()).get('x-profile-language') === 'es' ? 'es' : 'en'
}
