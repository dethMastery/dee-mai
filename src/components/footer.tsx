export const Footer = () => {
  return (
    <div className="bg-ctp-base/40 py-4 w-full text-ctp-text text-center">
      &copy; {String(new Date().getFullYear())}{' '}
      <a
        href="https://suphakit.net"
        className="hover:opacity-60 underline hover:no-underline"
        target="_blank"
      >
        Suphakit P.
      </a>
    </div>
  )
}
