
const MESSAGE =
  'EVIDENCE REVIEW IN PROGRESS • TELEMETRY IS PROVIDED FOR INVESTIGATION • VERIFY ORIGINAL SOURCES • '

export function TelemetryMarquee() {
  return (
    <aside
      className="telemetry-marquee"
      aria-label="Evidence review notice"
    >
      <p className="telemetry-marquee__accessible">
        Evidence review in progress. Telemetry is provided for
        investigation. Verify original sources.
      </p>

      <div
        className="telemetry-marquee__track"
        aria-hidden="true"
      >
        <span>{MESSAGE}</span>
        <span>{MESSAGE}</span>
      </div>
    </aside>
  )
}
