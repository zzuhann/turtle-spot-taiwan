import { useEffect, useState } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import TurtlePicture from '../ui/TurtlePicture'
import { carouselSlides } from '../../constants/carouselSlides'

const Carousel = () => {
  const [current, setCurrent] = useState(1)
  const [autoplay] = useState(() =>
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  )
  const [carouselRef, api] = useEmblaCarousel(
    { align: 'center', loop: true, startIndex: 1 },
    [autoplay],
  )

  const select = (index: number) => {
    api?.scrollTo(index)
    autoplay.reset()
  }

  const move = (direction: 'previous' | 'next') => {
    if (direction === 'previous') api?.scrollPrev()
    else api?.scrollNext()
    autoplay.reset()
  }

  useEffect(() => {
    if (!api) return
    const syncCurrent = () => setCurrent(api.selectedScrollSnap())
    syncCurrent()
    api.on('select', syncCurrent)
    return () => {
      api.off('select', syncCurrent)
    }
  }, [api])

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

export default Carousel
