import { createFileRoute } from '@tanstack/react-router'

import { useEffect, useRef, useState } from 'react'
import { useIntlayer, useLocale } from 'react-intlayer'

import { choices } from '#/modules/dbs/choices/provider'
import type { iChoice } from '#/modules/interfaces/choice'

export const Route = createFileRoute('/{-$locale}/random')({
  component: RouteComponent,
})

function RouteComponent() {
  const content = useIntlayer('random')
  const { locale } = useLocale()
  const lang = locale === 'th' ? 'th' : 'en'
  const altLang = lang === 'th' ? 'en' : 'th'

  const [choice, setChoice] = useState<iChoice>()
  const [randomState, setRandomState] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleChoice = () => {
    setChoice(choices[Math.floor(Math.random() * choices.length)])
  }

  const handleRandom = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setRandomState(true)

    const totalSteps = 16
    const step = (i: number) => {
      handleChoice()
      if (i >= totalSteps) {
        setRandomState(false)
        timerRef.current = null
        return
      }
      timerRef.current = setTimeout(() => step(i + 1), 50 + i * i * 2)
    }

    step(0)
  }

  useEffect(() => {
    handleRandom()
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <div className="flex flex-col justify-center items-center gap-6 w-full h-screen text-ctp-text">
      <div
        className={`flex flex-col justify-center items-center gap-4 px-2 border-2 border-solid rounded-xl w-[20rem] md:w-120 aspect-[1.64/1] text-center ${randomState ? 'border-ctp-text' : choice === undefined ? 'border-ctp-text' : choice.isPositive ? 'border-ctp-green' : 'border-ctp-red'}`}
      >
        <h1 className="font-bold text-4xl">{choice?.text[lang]}</h1>
        <p className="opacity-60 text-ctp-subtext text-xl">
          {choice?.text[altLang]}
        </p>
      </div>
      <button
        className="bg-ctp-sapphire hover:opacity-70 px-6 py-4 rounded text-ctp-crust hover:scale-95 cursor-pointer"
        onClick={handleRandom}
      >
        {content.button}
      </button>
    </div>
  )
}
