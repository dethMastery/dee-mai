import { useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export const Footer = () => {
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null)
  const [isStandalone, setIsStandalone] = useState(true)

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    setIsStandalone(standalone)
    if (standalone) return

    const onBeforeInstall = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setInstallPrompt(null)
      setIsStandalone(true)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    const { outcome } = await installPrompt.userChoice
    if (outcome === 'accepted') {
      setInstallPrompt(null)
    }
  }

  return (
    <div className="bottom-0 left-0 md:static fixed flex justify-center items-center gap-3 bg-ctp-base/40 py-4 w-full text-ctp-text text-center">
      <span>
        &copy; {String(new Date().getFullYear())}{' '}
        <a
          href="https://suphakit.net"
          className="hover:opacity-60 underline hover:no-underline"
          target="_blank"
        >
          Suphakit P.
        </a>
      </span>
      {!isStandalone && installPrompt && (
        <button
          type="button"
          onClick={handleInstall}
          className="bg-ctp-sapphire hover:opacity-80 px-2.5 py-0.5 rounded text-ctp-crust text-sm cursor-pointer"
        >
          Install App
        </button>
      )}
    </div>
  )
}
