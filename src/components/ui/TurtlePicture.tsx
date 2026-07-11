interface TurtlePictureProps {
  name: 'main' | 'left' | 'right'
  alt: string
  width: number
  height: number
  className?: string
}

const TurtlePicture = ({
  name,
  alt,
  width,
  height,
  className = '',
}: TurtlePictureProps) => {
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

export default TurtlePicture
