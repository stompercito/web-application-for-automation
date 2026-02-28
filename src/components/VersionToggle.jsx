import { useVersion } from '../context/VersionContext'
import './VersionToggle.css'

function VersionToggle() {
  const { version, setVersion } = useVersion()

  return (
    <div className="version-toggle">
      <span className="toggle-label">Version:</span>
      <div className="toggle-pills">
        {[1, 2, 3].map(v => (
          <button
            key={v}
            className={`toggle-pill ${version === v ? 'active' : ''} pill-v${v}`}
            onClick={() => setVersion(v)}
          >
            V{v}
          </button>
        ))}
      </div>
    </div>
  )
}

export default VersionToggle
