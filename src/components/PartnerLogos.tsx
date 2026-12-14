import logos from '../assets/partners.png'

// Original viewports in the 1406 × 488 logo sheet embedded in the mobile export.
const partners = [
  ['АгроДрон Про', '118 149 234 249'],
  ['Агропланер', '350 184 177 188'],
  ['AgroSputnik', '547 186 177 188'],
  ['Агросфера', '746 184 177 188'],
  ['Альбатрос', '945 192 177 188'],
  ['Липецкоблснаб', '1146 181 177 188'],
]
export function PartnerLogos() {
  return (
    <div className="partner-grid">
      {partners.map(([name, viewBox]) => (
        <div className="partner-mark" key={name}>
          <svg viewBox={viewBox} role="img" aria-label={name}>
            <image href={logos} width="1406" height="488" />
          </svg>
        </div>
      ))}
    </div>
  )
}
