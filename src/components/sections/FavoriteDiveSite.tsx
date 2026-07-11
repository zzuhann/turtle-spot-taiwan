import DivePin from './DivePin'

const FavoriteDiveSite = () => {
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

export default FavoriteDiveSite
