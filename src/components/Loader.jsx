export default function Loader({ hidden }) {
  return (
    <div id="loader" className={hidden ? 'hidden' : ''}>
      <div className="loader-logo">
        Sri<span>V</span>
      </div>
      <div className="loader-bar">
        <div className="loader-fill"></div>
      </div>
      <div className="loader-text">Loading portfolio</div>
    </div>
  )
}
