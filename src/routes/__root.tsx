import {
  HeadContent,
  Scripts,
  createRootRoute,
  useParams,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import { defaultLocale, getHTMLTextDir } from 'intlayer'
import { IntlayerProvider } from 'react-intlayer'

import { Footer } from '#/components/footer'
import { Navbar } from '#/components/navbar'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'ดีไหม | DeeMai',
      },
      // Open Graph
      { property: 'og:title', content: 'ดีไหม | DeeMai' },
      {
        property: 'og:description',
        content: 'ไม่รู้อะไร ก็แค่ตั้งคำถามแล้วสุ่มเอาก็พอแล้วป่ะ',
      },
      { property: 'og:image', content: '/og-image' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://deemai.detzz.in.th' },
      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'ดีไหม | DeeMai' },
      {
        name: 'twitter:description',
        content: 'ไม่รู้อะไร ก็แค่ตั้งคำถามแล้วสุ่มเอาก็พอแล้วป่ะ',
      },
      { name: 'twitter:image', content: '/og-image' },
      { name: 'twitter:url', content: 'https://deemai.detzz.in.th' },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const params = useParams({ strict: false })
  const locale = params.locale ?? defaultLocale

  return (
    <html dir={getHTMLTextDir(locale)} lang={locale}>
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="bg-ctp-crust w-full h-screen overflow-y-auto color-ctp-text">
          <IntlayerProvider locale={locale}>
            <Navbar />

            {children}

            <Footer />
          </IntlayerProvider>
        </div>

        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
