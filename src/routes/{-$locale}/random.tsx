import { createFileRoute } from '@tanstack/react-router'

import { useEffect, useState } from 'react'

import { choices } from '#/modules/dbs/choices/provider'
import { type iChoice } from '#/modules/interfaces/choice'
import { useIntlayer } from 'react-intlayer'

export const Route = createFileRoute('/{-$locale}/random')({
  component: RouteComponent,
})

function RouteComponent() {
  const content = useIntlayer('random')

  const [choice, setChoice] = useState<iChoice>()
  const [randomState, setRandomState] = useState<Boolean>(false)

  const handleChoice = () => {
    setChoice(choices[Math.floor(Math.random() * choices.length)])
  }

  const handleRandom = () => {
    let i = 0
    setRandomState(true)

    let x = setInterval(() => {
      if (i < 10) {
        handleChoice()
        i++
      }

      if (i === 10) {
        clearInterval(x)
        setRandomState(false)
      }
    }, 500)
  }

  useEffect(() => {
    handleRandom()
  }, [])

  return (
    <div className="flex flex-col justify-center items-center gap-6 w-full h-screen text-ctp-text">
      <div
        className={`flex flex-col justify-center items-center gap-4 px-2 border-2 border-solid rounded-xl w-[20rem] md:w-120 aspect-[1.64/1] text-center ${randomState ? 'border-ctp-text' : choice === undefined ? 'border-ctp-text' : choice.isPositive ? 'border-ctp-green' : 'border-ctp-red'}`}
      >
        <h1 className="font-bold text-4xl">
          {choice?.text[content.answer.value as 'th' | 'en'] as string}
        </h1>
        <p className="opacity-60 text-ctp-subtext text-xl">
          {choice?.text[content.answer.value === 'th' ? 'en' : 'th'] as string}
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
