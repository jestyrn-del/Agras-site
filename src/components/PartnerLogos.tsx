import { Artwork } from './Artwork'
import { partners } from '../partners'
export function PartnerLogos({ offset = 0 }: { offset?: number }) {
  return (
    <div className="partner-grid">
      {[...partners.slice(offset), ...partners.slice(0, offset)].map((name) => (
        <div className="partner-mark" key={name}>
          <Artwork name={name} />
        </div>
      ))}
    </div>
  )
}
