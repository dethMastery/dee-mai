import { LocalizedLink } from '#/components/localized-link'
import { createFileRoute } from '@tanstack/react-router'

import { useIntlayer } from 'react-intlayer'

export const Route = createFileRoute('/{-$locale}/')({ component: Home })

function Home() {
  const content = useIntlayer('index')

  return (
    <div className="flex flex-col justify-center items-center gap-4 w-full h-screen">
      {/* Header Text */}
      <div className="flex flex-col justify-center items-center gap-4 text-ctp-text text-center">
        <h1 className="mb-4 font-bold text-6xl">{content.heading.header}</h1>
        <p className="text-xl text-center">{content.heading.desp}</p>
      </div>

      <hr className="bg-ctp-text my-6 w-4/5 text-ctp-text" />

      {/* Button Container */}
      <div className="flex flex-col justify-center items-center text-center">
        <LocalizedLink
          to="/random"
          className="bg-ctp-sapphire hover:opacity-60 px-6 py-4 rounded hover:scale-95 hover:cursor-pointer"
        >
          {content.heading.button}
        </LocalizedLink>
      </div>
    </div>
  )
}
