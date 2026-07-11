import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/queryClient'
import { useActivities } from './hooks/useActivities'

const turtleDetails = [
  ['名字', '淡定哥'],
  ['品種', '綠蠵龜'],
  ['體型', '成年龜'],
  ['背甲花紋', '迷彩'],
  ['右臉鱗片', '眼下四片'],
  ['左臉鱗片', '眼下三片'],
  ['命名者', 'Chun-Ting Jeffery Liu'],
  ['回報者', '陳坤田'],
]

const navItems = [
  {
    label: '海龜地圖',
    english: 'Map',
    href: '#information',
    active: true,
  },
  {
    label: '文章分享',
    english: 'Article',
    href: '#witness-story',
    active: false,
  },
  {
    label: '關於我們',
    english: 'About',
    href: '#information',
    active: false,
  },
  {
    label: '教育資源',
    english: 'Resources',
    href: '#favorite-dive-site',
    active: false,
  },
  {
    label: '目擊回報',
    english: 'Report Sightings',
    href: '#witness-story',
    active: false,
  },
]

const carouselSlides = [
  { name: 'left', alt: '淡定哥左臉辨識照' },
  { name: 'main', alt: '綠蠵龜游過珊瑚礁' },
  { name: 'right', alt: '淡定哥右臉辨識照' },
  { name: 'left', alt: '淡定哥左臉辨識照' },
  { name: 'main', alt: '綠蠵龜游過珊瑚礁' },
  { name: 'right', alt: '淡定哥右臉辨識照' },
] as const

function TurtlePicture({
  name,
  alt,
  width,
  height,
  className = '',
}: {
  name: 'main' | 'left' | 'right'
  alt: string
  width: number
  height: number
  className?: string
}) {
  return (
    <picture>
      <source
        media="(min-width: 768px)"
        srcSet={`/images/turtle-${name}-desktop.webp`}
      />
      <img
        className={className}
        src={`/images/turtle-${name}-mobile.webp`}
        alt={alt}
        width={width}
        height={height}
      />
    </picture>
  )
}

function Header() {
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
          {navItems.map(({ label, english, href, active }) => (
            <a
              className={`min-h-11 uppercase ${active ? 'text-ocean-light' : 'text-white'}`}
              href={href}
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
            </a>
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

function Information() {
  return (
    <section
      id="information"
      className="relative overflow-hidden bg-ocean-light pb-0 pt-[120px] desktop:pt-36"
    >
      <h1
        className="marquee-word top-[192px] text-white tablet:top-[208px] desktop:top-[224px]"
        aria-label="Information"
      >
        <span className="marquee-track" aria-hidden="true">
          <span>Information Information&nbsp;</span>
          <span>Information Information&nbsp;</span>
        </span>
      </h1>
      <div className="relative mx-auto mb-10 size-60 overflow-hidden rounded-full border-6 border-white tablet:mb-20 tablet:size-80 desktop:size-[400px]">
        <TurtlePicture
          name="main"
          alt="海中悠游的綠蠵龜淡定哥"
          width={500}
          height={334}
          className="h-full w-full -scale-x-100 object-cover"
        />
      </div>

      <div className="relative mx-auto h-[1314px] w-full rounded-t-[20px] tablet:h-[753px] tablet:max-w-[688px] desktop:h-[800px] desktop:max-w-[922px] desktop:rounded-t-[0]">
        <h2 className="flex h-[57px] w-full rounded-t-[20px] bg-black-100 px-6 pb-3 pt-4 text-lg font-bold tracking-[0.36px] desktop:h-[63px] desktop:w-[318px] desktop:px-10 desktop:text-[1.375rem] desktop:tracking-[0.44px]">
          淡定哥&nbsp;#TW01H0064
        </h2>
        <div className="turtle-details flex h-[1257px] flex-col gap-y-6 bg-fff px-6 pb-10 pt-6 tablet:grid tablet:h-[696px] tablet:grid-cols-2 tablet:gap-x-4 tablet:px-6 desktop:h-[737px] desktop:gap-x-6 desktop:px-10 desktop:pt-8">
          {turtleDetails.map(([label, value]) => (
            <p
              className="border-b border-ocean-light pb-2 text-base leading-7 tablet:text-lg tablet:font-medium desktop:first:text-base desktop:first:font-bold"
              key={label}
            >
              {label}：{value}
            </p>
          ))}
          <p className="flex items-start border-b border-ocean-light pb-2 text-base leading-7 tablet:col-span-2 tablet:text-lg tablet:font-medium">
            <span className="shrink-0">外型特徵：</span>
            <span>
              背甲中間受傷，2017/03/24記錄到時已經有受傷了，目前看起來還沒好。
            </span>
          </p>
          <figure className="tablet:border-b tablet:border-ocean-light tablet:pb-4">
            <figcaption className="mb-2 text-base tablet:mb-4 tablet:font-bold desktop:leading-[1.6]">
              左臉：
            </figcaption>
            <TurtlePicture
              name="left"
              alt="淡定哥左臉辨識照"
              width={500}
              height={282}
              className="aspect-[327/240] w-full rounded object-cover tablet:h-[200px] tablet:aspect-auto desktop:h-[262px]"
            />
          </figure>
          <figure className="tablet:border-b tablet:border-ocean-light tablet:pb-4">
            <figcaption className="mb-2 text-base tablet:mb-4 tablet:font-bold desktop:leading-[1.6]">
              右臉：
            </figcaption>
            <TurtlePicture
              name="right"
              alt="淡定哥右臉辨識照"
              width={500}
              height={334}
              className="aspect-[327/240] w-full rounded object-cover tablet:h-[200px] tablet:aspect-auto desktop:h-[262px]"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}

function Carousel() {
  const [current, setCurrent] = useState(1)
  const [autoplay] = useState(() =>
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  )
  const [carouselRef, api] = useEmblaCarousel(
    { align: 'center', loop: true, startIndex: 1 },
    [autoplay],
  )

  useEffect(() => {
    if (!api) return
    const syncCurrent = () => setCurrent(api.selectedScrollSnap())
    syncCurrent()
    api.on('select', syncCurrent)
    return () => {
      api.off('select', syncCurrent)
    }
  }, [api])

  const select = (index: number) => {
    api?.scrollTo(index)
    autoplay.reset()
  }

  const move = (direction: 'previous' | 'next') => {
    if (direction === 'previous') api?.scrollPrev()
    else api?.scrollNext()
    autoplay.reset()
  }

  return (
    <section
      id="turtle-carousel"
      aria-label="海龜照片輪播"
      className="relative z-[3] overflow-hidden rounded-b-3xl bg-black-100 px-6 py-20 tablet:px-10 desktop:h-[790px] desktop:rounded-b-[40px] desktop:px-0 desktop:pb-0 desktop:pt-[120px]"
    >
      <div
        className="mx-auto w-full max-w-[327px] overflow-hidden tablet:max-w-[688px] desktop:max-w-none desktop:overflow-visible"
        ref={carouselRef}
        role="group"
        aria-label="照片滑動區"
      >
        <div className="flex touch-pan-y touch-pinch-zoom">
          {carouselSlides.map((slide, index) => (
            <div
              className="flex h-[249px] min-w-0 flex-[0_0_100%] items-center justify-center tablet:h-[524px] desktop:h-[540px] desktop:flex-[0_0_924px]"
              key={index}
            >
              <div
                className={`h-[249px] w-full overflow-hidden rounded-xl transition-[opacity,transform] duration-300 tablet:h-[524px] desktop:rounded-2xl ${index === current ? 'scale-100 opacity-100 desktop:h-[540px] desktop:w-[720px]' : 'scale-[0.98] opacity-75 desktop:h-[510px] desktop:w-[680px] desktop:scale-100 desktop:opacity-50'}`}
              >
                <TurtlePicture
                  name={slide.name}
                  alt={index === current ? slide.alt : ''}
                  width={500}
                  height={334}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute left-1/2 top-[390px] hidden w-[1008px] -translate-x-1/2 -translate-y-1/2 justify-between desktop:flex">
        <button
          className="carousel-button pointer-events-auto grid"
          type="button"
          aria-label="上一張照片"
          onClick={() => move('previous')}
        >
          <img src="/icons/arrow-left.svg" alt="" width="48" height="48" />
        </button>
        <button
          className="carousel-button pointer-events-auto grid"
          type="button"
          aria-label="下一張照片"
          onClick={() => move('next')}
        >
          <img src="/icons/arrow-right.svg" alt="" width="48" height="48" />
        </button>
      </div>
      <div className="mt-4 flex items-center justify-center gap-6 desktop:mt-10">
        <button
          className="carousel-button desktop:hidden"
          type="button"
          aria-label="上一張照片"
          onClick={() => move('previous')}
        >
          <img src="/icons/arrow-left.svg" alt="" width="48" height="48" />
        </button>
        <div
          className="flex items-center gap-1.5 desktop:gap-2.5"
          role="group"
          aria-label={`照片導覽，第 ${current + 1} 張，共 ${carouselSlides.length} 張`}
        >
          {carouselSlides.map((_, index) => (
            <button
              className="grid place-items-center p-2 -m-2"
              type="button"
              aria-label={`顯示第 ${index + 1} 張照片`}
              aria-current={index === current ? 'true' : undefined}
              key={index}
              onClick={() => select(index)}
            >
              <span
                className={
                  index === current
                    ? 'h-1.5 w-3 rounded-full bg-black-700 desktop:h-2.5 desktop:w-6'
                    : 'size-1.5 rounded-full bg-fff desktop:size-2.5 desktop:bg-white'
                }
              />
            </button>
          ))}
        </div>
        <button
          className="carousel-button desktop:hidden"
          type="button"
          aria-label="下一張照片"
          onClick={() => move('next')}
        >
          <img src="/icons/arrow-right.svg" alt="" width="48" height="48" />
        </button>
      </div>
    </section>
  )
}

function DivePin({
  children,
  accent = false,
}: {
  children: string
  accent?: boolean
}) {
  return (
    <div className={`dive-pin-wrap ${accent ? 'pin-accent' : 'pin-light'}`}>
      <div className="dive-pin-shape-box">
        <div className="dive-pin-shape" />
      </div>
      <div className="dive-pin">
        <div>
          <span>最愛潛點</span>
          <strong>{children}</strong>
        </div>
      </div>
      <span className="dive-shadow" aria-hidden="true" />
    </div>
  )
}

function FavoriteDiveSite() {
  return (
    <section
      id="favorite-dive-site"
      className="relative z-[2] h-[764px] overflow-hidden rounded-b-3xl bg-black-700 desktop:-mt-10 desktop:h-[880px] desktop:rounded-b-[40px]"
    >
      <h2
        className="marquee-word top-[322px] text-black-500 tablet:top-[310px] desktop:top-[320px]"
        aria-label="Favorite Dive Site"
      >
        <span className="marquee-track" aria-hidden="true">
          <span>Favorite Dive Site Favorite Dive Site&nbsp;</span>
          <span>Favorite Dive Site Favorite Dive Site&nbsp;</span>
        </span>
      </h2>
      <div className="relative mx-auto h-full w-[375px] tablet:w-[768px] desktop:w-full desktop:max-w-[1440px]">
        <div className="absolute left-8 top-20 tablet:left-10 desktop:left-[7.014%]">
          <DivePin accent>花瓶岩</DivePin>
        </div>
        <div className="absolute left-8 top-[402px] tablet:left-[417px] desktop:left-[59.167%] desktop:top-[350px]">
          <DivePin>美人洞</DivePin>
        </div>
      </div>
    </section>
  )
}

function WitnessStory() {
  const { data, isLoading, isError, error } = useActivities()
  const activities = data ?? []
  const [index, setIndex] = useState(0)
  const activity = activities[index]
  const isEmpty = !isLoading && !isError && activities.length === 0
  const pointerStartX = useRef<number | null>(null)

  useEffect(() => {
    if (activities.length === 0) return
    const timer = setTimeout(() => {
      setIndex((current) => (current + 1) % activities.length)
    }, 6000)
    return () => clearTimeout(timer)
  }, [index, activities.length])

  const goTo = (nextIndex: number) => {
    if (activities.length === 0) return
    setIndex(
      ((nextIndex % activities.length) + activities.length) % activities.length,
    )
  }
  const move = (direction: 'previous' | 'next') =>
    goTo(index + (direction === 'previous' ? -1 : 1))

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    pointerStartX.current = event.clientX
  }
  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    if (pointerStartX.current === null) return
    const delta = event.clientX - pointerStartX.current
    pointerStartX.current = null
    if (delta > 40) move('previous')
    else if (delta < -40) move('next')
  }

  return (
    <section
      id="witness-story"
      className="relative z-[1] -mt-6 flex h-[560px] items-end justify-center overflow-hidden bg-ocean-light tablet:mt-0 tablet:h-[760px] desktop:-mt-10 desktop:h-[800px] desktop:rounded-b-[40px]"
    >
      <h2
        className="marquee-word top-[224px] text-white tablet:top-[308px] desktop:top-[320px]"
        aria-label="Witness Story"
      >
        <span className="marquee-track" aria-hidden="true">
          <span>Witness Story Witness Story&nbsp;</span>
          <span>Witness Story Witness Story&nbsp;</span>
        </span>
      </h2>
      <article
        className="relative z-[1] mx-auto flex h-[496px] w-[311px] flex-col rounded-t-[40px] bg-black-700 pt-10 text-center text-white tablet:h-[680px] tablet:w-[512px] desktop:w-[560px]"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div
          className="absolute inset-y-0 left-0 z-0 w-1/2"
          aria-hidden="true"
          onClick={() => move('previous')}
        />
        <div
          className="absolute inset-y-0 right-0 z-0 w-1/2"
          aria-hidden="true"
          onClick={() => move('next')}
        />
        <button
          className="carousel-button absolute right-full top-1/2 z-10 mr-4 hidden -translate-y-1/2 tablet:mr-2 tablet:grid desktop:mr-10"
          type="button"
          aria-label="上一則目擊動態"
          disabled={activities.length <= 1}
          onClick={() => move('previous')}
        >
          <img
            src="/icons/arrow-left-ocean.svg"
            alt=""
            width="40"
            height="40"
          />
        </button>
        <button
          className="carousel-button absolute left-full top-1/2 z-10 ml-4 hidden -translate-y-1/2 tablet:ml-2 tablet:grid desktop:ml-10"
          type="button"
          aria-label="下一則目擊動態"
          disabled={activities.length <= 1}
          onClick={() => move('next')}
        >
          <img
            src="/icons/arrow-right-ocean.svg"
            alt=""
            width="48"
            height="48"
          />
        </button>
        <div className="px-4 tablet:px-6">
          {activities.length > 0 && (
            <div
              className="mb-5 flex gap-1.5 tablet:mb-4"
              role="group"
              aria-label={`目擊動態進度，第 ${index + 1} 則，共 ${activities.length} 則`}
            >
              {activities.map((_, dotIndex) => (
                <span
                  className="h-1 flex-1 overflow-hidden rounded bg-black-600"
                  key={dotIndex}
                >
                  <span
                    className={
                      dotIndex < index
                        ? 'block h-full w-full rounded bg-ocean-light'
                        : dotIndex === index
                          ? 'story-progress block h-full w-full origin-left rounded bg-ocean-light'
                          : 'block h-full w-0 rounded bg-ocean-light'
                    }
                  />
                </span>
              ))}
            </div>
          )}
          <p className="flex items-center gap-3 text-left text-base font-medium text-white/60">
            <img src="/icons/story.svg" alt="" width="40" height="40" />
            目擊動態
          </p>
        </div>
        {isLoading && (
          <p
            role="status"
            className="absolute top-[124px] tablet:top-[144px] left-1/2 w-[263px] -translate-x-1/2 px-6 text-base font-medium text-white/80"
          >
            目擊動態載入中...
          </p>
        )}
        {isError && (
          <p
            role="alert"
            className="absolute top-[124px] tablet:top-[144px] left-1/2 w-[263px] -translate-x-1/2 px-6 text-base font-medium text-white"
          >
            {error?.message ?? '無法載入目擊動態，請稍後再試'}
          </p>
        )}
        {isEmpty && (
          <p className="absolute top-[124px] tablet:top-[144px] left-1/2 w-[263px] -translate-x-1/2 px-6 text-base font-medium text-white/80">
            目前沒有目擊動態
          </p>
        )}
        {activity && (
          <div
            className="witness-enter absolute top-[124px] tablet:top-[144px] left-1/2 -translate-x-1/2"
            key={index}
          >
            <time className="text-xl font-bold tablet:text-[1.75rem] tablet:leading-[1.6] tablet:tracking-[0.56px]">
              {activity.date}
            </time>
            <h3 className="mx-auto mt-6 flex flex-col items-center gap-[11px] text-lg font-medium tablet:mt-10 tablet:text-[1.75rem] tablet:font-bold tablet:leading-[1.6] tablet:tracking-[0.56px]">
              <span className="bg-white px-3 py-1 text-black-700 tablet:px-5 tablet:py-2">
                {activity.title}
              </span>
              {activity.description && (
                <span className="line-clamp-4 max-w-[263px] bg-white px-3 py-1 text-black-700 tablet:line-clamp-3 tablet:max-w-[416px] tablet:px-5 tablet:py-2 desktop:max-w-[464px]">
                  {activity.description}
                </span>
              )}
            </h3>
          </div>
        )}
        {activity?.post_link && (
          <a
            className="absolute bottom-10 tablet:bottom-[80.5px] left-1/2 -translate-x-1/2 inline-flex px-4 py-2 tablet:px-6 tablet:py-3 items-center rounded-full bg-ocean-light text-sm font-bold text-black-700 tablet:mt-[185px] tablet:text-lg"
            href={activity.post_link}
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW POST
          </a>
        )}
      </article>
    </section>
  )
}

function Footer() {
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
        <a href="https://www.facebook.com/turtletw/">Facebook</a>
        <a href="https://www.instagram.com/turtletw/">Instagram</a>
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

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-w-80 overflow-x-hidden bg-ocean-light text-black-700">
        <Header />
        <main>
          <Information />
          <Carousel />
          <FavoriteDiveSite />
          <WitnessStory />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  )
}

export default App
