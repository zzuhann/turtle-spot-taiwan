interface DivePinProps {
  children: string
  accent?: boolean
}

const DivePin = ({ children, accent = false }: DivePinProps) => {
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

export default DivePin
