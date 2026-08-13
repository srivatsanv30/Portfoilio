export default function EasterEgg({ show, onClose }) {
  return (
    <div id="easter" className={show ? 'show' : ''}>
      <div className="easter-content">
        <div className="easter-title">🎉 You Found It!</div>
        <div className="easter-sub">
          You clicked the logo 5 times.
          <br />
          I like your curiosity.
        </div>
        <button className="easter-close" onClick={onClose}>
          ← Back to Portfolio
        </button>
      </div>
    </div>
  )
}
