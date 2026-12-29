import type { Locale } from '../lib/i18n'

/** İki dilde birden yazılan içerik: dillerden biri eksikse derleme hatası. */
export type Localized<T = string> = Record<Locale, T>
