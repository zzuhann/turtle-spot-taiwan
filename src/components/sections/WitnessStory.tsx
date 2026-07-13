import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { useActivities } from '../../hooks/useActivities'

const AUTO_ADVANCE_MS = 6000

const WitnessStory = () => {
  const { data, isLoading, isLoadingError, error } = useActivities()
  const activities = [...(data ?? [])].sort((a, b) =>
    a.date.localeCompare(b.date),
  )
  const [index, setIndex] = useState(0)
  const activity = activities[index]
  const isEmpty = !isLoading && !isLoadingError && activities.length === 0
  const pointerStart = useRef<{ x: number; y: number } | null>(null)
  const suppressClick = useRef(false)

  const goTo = (nextIndex: number) => {
    if (activities.length === 0) return
    setIndex(
      ((nextIndex % activities.length) + activities.length) % activities.length,
    )
  }

  const move = (direction: 'previous' | 'next') =>
    goTo(index + (direction === 'previous' ? -1 : 1))

  const handleZoneClick = (direction: 'previous' | 'next') => {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    move(direction)
  }

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    pointerStart.current = { x: event.clientX, y: event.clientY }
  }

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    if (pointerStart.current === null) return
    const dx = event.clientX - pointerStart.current.x
    const dy = event.clientY - pointerStart.current.y
    pointerStart.current = null
    if (Math.abs(dx) <= Math.abs(dy)) return
    if (dx > 40) {
      move('previous')
      suppressClick.current = true
    } else if (dx < -40) {
      move('next')
      suppressClick.current = true
    }
  }

  useEffect(() => {
    setIndex((current) =>
      activities.length === 0
        ? 0
        : ((current % activities.length) + activities.length) %
          activities.length,
    )
  }, [activities.length])

  useEffect(() => {
    if (activities.length === 0) return
    const timer = setTimeout(() => {
      setIndex((current) => (current + 1) % activities.length)
    }, AUTO_ADVANCE_MS)
    return () => clearTimeout(timer)
  }, [index, activities.length])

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
          onClick={() => handleZoneClick('previous')}
        />
        <div
          className="absolute inset-y-0 right-0 z-0 w-1/2"
          aria-hidden="true"
          onClick={() => handleZoneClick('next')}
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
                    style={
                      dotIndex === index
                        ? { animationDuration: `${AUTO_ADVANCE_MS}ms` }
                        : undefined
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
        {isLoadingError && (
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

export default WitnessStory
