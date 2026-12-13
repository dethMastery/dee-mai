import { useLocation } from '@tanstack/react-router'
import {
  getLocaleName,
  getPathWithoutLocale,
  getPrefix,
  Locales,
} from 'intlayer'
import type { FC } from 'react'
import { useLocale } from 'react-intlayer'

import { isModifiedClick, LocalizedLink, type To } from './localized-link'

export const LocaleSwitcher: FC = () => {
  const { pathname } = useLocation()

  const { availableLocales, locale, setLocale } = useLocale()

  const pathWithoutLocale = getPathWithoutLocale(pathname)

  return (
    <ol className="flex justify-end px-2 md:px-4 w-full">
      {availableLocales.map((localeEl) => {
        if (localeEl !== locale) {
          return (
            <li key={localeEl}>
              <LocalizedLink
                aria-current={localeEl === locale ? 'page' : undefined}
                onClick={(event) => {
                  // Modified clicks open a new tab: keep this tab's locale
                  if (isModifiedClick(event)) return

                  setLocale(localeEl)
                }}
                params={{ locale: getPrefix(localeEl).localePrefix }}
                to={pathWithoutLocale as To}
              >
                <span
                  dir="ltr"
                  lang={Locales.ENGLISH}
                  className="flex justify-center items-center bg-ctp-overlay0/40 hover:opacity-60 rounded-full w-15 aspect-square text-xl cursor-pointer"
                >
                  {/* Language in English - e.g. French */}
                  {getLocaleName(localeEl, Locales.ENGLISH) === 'Thai'
                    ? '🇹🇭'
                    : '🇬🇧'}
                </span>
              </LocalizedLink>
            </li>
          )
        }
      })}
    </ol>
  )
}
