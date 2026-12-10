import { createFileRoute } from '@tanstack/react-router'
import ImageResponse from 'takumi-js/response'

import stylesheet from '../styles.css?inline'

export const Route = createFileRoute('/og-image')({
  server: {
    handlers: {
      GET() {
        const title = 'Dee Mai'
        const description = 'Arai mai roo, I’m Dee Mai'

        return new ImageResponse(
          <div className="w-full h-full macchiato">
            <div className="flex flex-col justify-center items-center gap-4 bg-ctp-crust p-4 w-full h-full">
              <p className="font-bold text-ctp-text text-6xl text-center">
                {title}
              </p>
              <hr className="bg-ctp-text w-4/5 text-ctp-text" />
              <p className="font-medium text-ctp-text text-3xl text-center">
                {description}
              </p>
            </div>
          </div>,
          {
            width: 1200,
            height: 630,
            css: stylesheet,
          },
        )
      },
    },
  },
})
