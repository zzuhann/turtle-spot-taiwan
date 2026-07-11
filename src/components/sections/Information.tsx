import TurtlePicture from '../ui/TurtlePicture'
import { turtleDetails } from '../../constants/turtleDetails'

const Information = () => {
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

      <div className="relative mx-auto w-full rounded-t-[20px] tablet:h-[753px] tablet:max-w-[688px] desktop:h-[800px] desktop:max-w-[922px] desktop:rounded-t-[0]">
        <h2 className="flex h-[57px] w-full rounded-t-[20px] bg-black-100 px-6 pb-3 pt-4 text-lg font-bold tracking-[0.36px] desktop:h-[63px] desktop:w-[318px] desktop:px-10 desktop:text-[1.375rem] desktop:tracking-[0.44px]">
          淡定哥&nbsp;#TW01H0064
        </h2>
        <div className="turtle-details flex flex-col gap-y-6 bg-fff px-6 pb-10 pt-6 tablet:grid tablet:h-[696px] tablet:grid-cols-2 tablet:gap-x-4 tablet:px-6 desktop:h-[737px] desktop:gap-x-6 desktop:px-10 desktop:pt-8">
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

export default Information
