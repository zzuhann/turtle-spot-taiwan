import { useEffect, useState } from 'react'
import { navItems } from '../../constants/navItems'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-10 flex h-10 items-center justify-between pl-4 desktop:h-16 desktop:pl-6 ${isOpen ? 'bg-black-700 text-white' : ''}`}
    >
      <a
        className="flex h-10 items-center gap-2 text-base font-black desktop:h-16 desktop:gap-4 desktop:text-2xl"
        href="#information"
        aria-label="Turtle Spot Taiwan 首頁"
      >
        <img
          className={isOpen ? 'brightness-0 invert' : ''}
          src="/icons/logo.svg"
          alt=""
          width="22"
          height="22"
        />
        Turtle Spot Taiwan
      </a>
      <div className="flex h-full items-center rounded-bl-xl bg-black-700 text-white">
        <button
          className="h-10 min-w-12 px-3 text-base font-bold uppercase tracking-[1.6px] desktop:h-16 desktop:min-w-[76px] desktop:px-[26px]"
          type="button"
          aria-label="切換語言"
        >
          En
        </button>
        <span className="h-full w-px bg-black-600" />
        <button
          className="grid h-10 min-w-12 place-items-center px-3 desktop:h-16 desktop:min-w-[76px] desktop:px-[26px]"
          type="button"
          aria-label="切換聲音"
        >
          <img
            className="brightness-0 invert"
            src="/icons/sound.svg"
            alt=""
            width="24"
            height="24"
          />
        </button>
        <span className="h-full w-px bg-black-600" />
        <button
          className="flex h-10 min-w-12 items-center justify-center gap-2 px-3 desktop:h-16 desktop:min-w-[118px] desktop:px-[26px]"
          type="button"
          aria-label={isOpen ? '關閉選單' : '開啟選單'}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <img
            src={isOpen ? '/icons/close.svg' : '/icons/menu.svg'}
            alt=""
            width="24"
            height="24"
          />
          <span className="hidden text-base font-bold uppercase tracking-[1.6px] desktop:inline">
            Menu
          </span>
        </button>
      </div>
      <nav
        id="site-navigation"
        aria-label="頁面導覽"
        inert={!isOpen}
        className={`absolute inset-x-0 top-full -z-10 flex h-[470px] flex-col items-end gap-10 rounded-b-3xl bg-black-700 p-10 text-right font-['Noto_Sans_TC'] text-white transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none desktop:h-[496px] desktop:items-start desktop:gap-20 desktop:rounded-b-[40px] desktop:px-[clamp(40px,calc(38.702vw_-_356.308px),201px)] desktop:pt-[120px] desktop:text-left ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}
      >
        <div className="flex w-full flex-col text-base font-medium leading-[1.8] desktop:flex-row desktop:gap-[clamp(24px,calc(13.462vw_-_113.846px),80px)] desktop:leading-[1.6]">
          {navItems.map(({ label, english }) => (
            <button
              className="min-h-11 text-right uppercase text-white hover:text-ocean-light desktop:text-left"
              type="button"
              aria-label={label}
              key={label}
              onClick={() => setIsOpen(false)}
            >
              <span className="block whitespace-nowrap desktop:text-lg desktop:tracking-[0.36px]">
                {label}
              </span>
              <strong className="hidden whitespace-nowrap text-[2rem] font-black leading-[1.4] normal-case desktop:block">
                {english}
              </strong>
            </button>
          ))}
        </div>
        <div className="flex w-full flex-col items-end gap-10 desktop:flex-row desktop:items-start desktop:gap-20">
          <div className="flex flex-col gap-1 desktop:gap-2">
            <span className="text-sm font-normal leading-[1.8] text-black-100 desktop:text-base">
              聯絡我們 ——
            </span>
            <a
              className="text-base font-bold leading-[1.4] desktop:text-2xl"
              href="mailto:info@gmail.com"
            >
              info@gmail.com
            </a>
          </div>
          <div className="flex flex-col gap-1 desktop:gap-2">
            <span className="text-sm font-normal leading-[1.8] text-black-100 desktop:text-base">
              追蹤我們 ——
            </span>
            <p className="text-base font-bold leading-[1.4] desktop:text-2xl">
              facebook / instagram
            </p>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
