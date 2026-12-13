import { LocaleSwitcher } from './locale-switcher'

export const Navbar = () => {
  return (
    <div className="top-0 left-0 fixed px-0 md:px-4 py-2 w-full text-ctp-text">
      <LocaleSwitcher />
    </div>
  )
}
