const Footer = () => {
  return (
    <footer className="grid content-start gap-x-10 gap-y-10 bg-ocean px-6 py-20 tablet:px-12 desktop:-mt-10 desktop:h-[420px] desktop:grid-cols-[1fr_auto_auto] desktop:gap-y-0 desktop:px-20 desktop:pb-[137px]">
      <div className="desktop:contents">
        <p className="text-[2rem] font-black leading-[1.4] tracking-[0.64px] desktop:col-span-3 desktop:text-[2.5rem] desktop:tracking-[0.8px]">
          Turtle Spot Taiwan
        </p>
        <small className="mt-2 block text-base font-bold leading-[1.6] tracking-[0.32px] text-black-600 desktop:mt-0 desktop:self-end">
          © 2021 Turtle Spot Taiwan
        </small>
      </div>
      <address className="flex flex-col gap-y-1 desktop:gap-y-2 text-[1.375rem] font-bold not-italic leading-[1.6] tracking-[0.44px] desktop:text-lg desktop:tracking-[0.36px]">
        <small className="hidden desktop:block desktop:text-base desktop:tracking-[0.32px]">
          contact us：
        </small>
        <a href="mailto:tstservice@gmail.com">tstservice@gmail.com</a>
        <a href="https://www.facebook.com/turtletw/" target="_blank">
          Facebook
        </a>
        <a href="https://www.instagram.com/turtletw/" target="_blank">
          Instagram
        </a>
      </address>
      <div className="hidden desktop:block">
        <small className="text-base font-bold tracking-[0.32px]">
          sponsor：
        </small>
        <img
          className="mt-2"
          src="/icons/sponsor-logo.svg"
          alt="Keep Walking Fund"
          width="120"
          height="105"
        />
      </div>
    </footer>
  )
}

export default Footer
