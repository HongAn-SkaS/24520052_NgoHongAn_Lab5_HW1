
import './TelemetryMarquee.css'

export function TelemetryMarquee() {
  const message =
    'KRAFTON PUBG VIETNAM CHAMPIONSHIP · EVIDENCE REVIEW IN PROGRESS · #JUSTICEFORHIMASSTANVUU'

  return (
    <aside
      className="telemetry-marquee"
      aria-label="Championship telemetry announcement"
    >
      <span className="visually-hidden">{message}</span>

      <div className="telemetry-marquee__track" aria-hidden="true">
        <span>{message}</span>
        <span>{message}</span>
      </div>
    </aside>
  )
}
