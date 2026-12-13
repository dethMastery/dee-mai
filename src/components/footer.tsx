export const Footer = () => {
  return (
    <div className="bottom-0 left-0 fixed bg-ctp-base/40 py-4 w-full text-ctp-text text-center md:inherit">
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
