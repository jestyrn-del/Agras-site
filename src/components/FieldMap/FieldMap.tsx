import { geoConicEqualArea, geoPath } from 'd3-geo'
import { useMemo, useState, useLayoutEffect, useRef } from 'react'
import { Geography, MapProvider, useGeographies } from 'react-simple-maps'

// Generated from the original GeoJSON with geo2topo -q 100000 regions=russia-regions.geojson.
import russiaRegions from '../../assets/maps/russia-regions.topo.json?url'
import pin from '../../assets/icons/pin.svg'
import close from '../../assets/icons/close.svg'
import chevron from '../../assets/icons/chevron.svg'
import { warehouses } from '../../data/warehouses'
import './FieldMap.css'
import { useMobile } from '../../useMobile'
import arrow from '../../assets/icons/arrow.svg'

const moss = `${import.meta.env.BASE_URL}Assets/Hero-Background.svg`

// Both the SVG paths and the tips of the location pins use the same projection.
const width = 1200
const height = 608
const projection = geoConicEqualArea()
  .rotate([-100, 0])
  .parallels([50, 70])
  .translate([658.456, 801.575])
  .scale(853.103)

const fills = ['#baca74', '#acbf60', '#cbd985', '#a5b958']
const statistics = [
  ['хозяйств', 'работают на нашей технике'],
  ['гектар', 'обработано за сезон'],
  ['лет', 'на рынке агротехники'],
  ['часов', 'среднее время выезда сервиса'],
  ['позиций', 'ходовых запчастей на складе'],
]

function RegionMap() {
  const mobile = useMobile()
  const viewport = useRef<HTMLDivElement>(null)
  const { geographies } = useGeographies({ geography: russiaRegions })
  const regions = useMemo(
    () =>
      geographies
        .map((geo) => ({
          geo,
          id: Number(geo.properties?.id),
          name: String(geo.properties?.name),
        }))
        .sort((a, b) => a.name.localeCompare(b.name, 'ru')),
    [geographies],
  )
  const [regionId, setRegionId] = useState<number | null>(warehouses[0]?.regionId ?? null)
  const region = regions.find((item) => item.id === regionId)
  const locations = warehouses.filter((item) => item.regionId === regionId)

  // Scroll a magnified map instead of shrinking the smallest regions to a few pixels.
  useLayoutEffect(() => {
    const node = viewport.current
    if (!node || !mobile || !region) return
    const site = warehouses.find((item) => item.regionId === region.id)
    const point = site ? projection(site.coordinates) : geoPath(projection).centroid(region.geo)
    if (!point) return
    const center = () => {
      node.scrollLeft = (point[0] / width) * node.scrollWidth - node.clientWidth * 0.55
    }
    center()
    const observer = new ResizeObserver(center)
    observer.observe(node)
    return () => observer.disconnect()
  }, [mobile, region])

  function pan(direction: number) {
    const node = viewport.current
    if (!node) return
    const end = node.scrollWidth - node.clientWidth
    let left = node.scrollLeft + direction * node.clientWidth * 0.72
    if (direction === 1 && node.scrollLeft >= end - 1) left = 0
    if (direction === -1 && node.scrollLeft < 1) left = end
    node.scrollTo({
      left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <div className="map-layout" id="regional-map">
      <div ref={viewport} className="map-viewport">
        <div className="field-map">
          <svg
            className="region-map"
            viewBox={`0 0 ${width} ${height}`}
            role="group"
            aria-label="Регионы России"
          >
            {mobile && (
              <defs>
                {fills.map((color, i) => (
                  <pattern
                    id={`terrain-${i}`}
                    key={color}
                    patternUnits="userSpaceOnUse"
                    width={width}
                    height={height}
                  >
                    <rect width={width} height={height} fill={color} />
                    <image href={moss} width={width} height={width} y={-270} opacity=".23" />
                  </pattern>
                ))}
              </defs>
            )}
            <g id="region-outlines">
              {regions.map(({ geo, id, name }) => (
                <Geography
                  key={id}
                  geography={geo}
                  className="map-region"
                  role="button"
                  aria-label={name}
                  aria-pressed={id === regionId}
                  tabIndex={-1}
                  fill={mobile ? `url(#terrain-${id % fills.length})` : fills[id % fills.length]}
                  onClick={() => setRegionId(id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setRegionId(id)
                    }
                  }}
                >
                  <title>{name}</title>
                </Geography>
              ))}
            </g>
          </svg>
          {warehouses.map((warehouse) => {
            const point = projection(warehouse.coordinates)
            if (!point) return null
            return (
              <button
                key={warehouse.id}
                type="button"
                style={{ left: `${(point[0] / width) * 100}%`, top: `${(point[1] / height) * 100}%` }}
                className="map-pin"
                aria-label={`Склад: ${warehouse.city}`}
                aria-pressed={regionId === warehouse.regionId}
                onClick={() => setRegionId(warehouse.regionId)}
              >
                <img src={pin} alt="" />
              </button>
            )
          })}
        </div>
      </div>
      {mobile &&
        [-1, 1].map((direction) => (
          <button
            key={direction}
            type="button"
            className={direction < 0 ? 'map-pan map-west' : 'map-pan map-east'}
            aria-label={direction < 0 ? 'Показать западнее' : 'Показать восточнее'}
            onClick={() => pan(direction)}
          >
            <img src={arrow} alt="" />
          </button>
        ))}
      <aside className="map-panel" aria-label="Техника по регионам">
        <div className="map-panel-header">
          <label htmlFor="region-picker">Регион</label>
          {region && (
            <button
              className="map-tooltip-close"
              type="button"
              onClick={() => setRegionId(null)}
              aria-label="Закрыть информацию"
            >
              <img src={close} alt="" />
            </button>
          )}
        </div>
        {/* Native keyboard and touch alternative for small regions and islands. */}
        <div className="region-picker">
          <select
            id="region-picker"
            value={region?.id ?? ''}
            disabled={!regions.length}
            onChange={(event) => setRegionId(Number(event.target.value))}
          >
            <option value="" disabled>
              Выберите регион
            </option>
            {regions.map(({ id, name }) => (
              <option value={id} key={id}>
                {name}
              </option>
            ))}
          </select>
          <span aria-hidden="true">
            {region?.name ?? (regions.length ? 'Выберите регион' : 'Загружаем карту…')}
          </span>
          <img src={chevron} alt="" />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {region && (
            <div className="map-tooltip">
              <span className="sr-only">{region.name}</span>
              {locations.length ? (
                locations.map((location) => (
                  <div key={location.id} className="location-data">
                    <dl>
                      <dt>Город</dt>
                      <dd>{location.city}</dd>
                    </dl>
                    {location.equipment.map((item) => (
                      <dl key={item.model}>
                        <dt>Модель</dt>
                        <dd>{item.model}</dd>
                        <dt>Количество</dt>
                        <dd>{item.quantity} ед.</dd>
                      </dl>
                    ))}
                  </div>
                ))
              ) : (
                <p>Нет данных о городах и технике в этом регионе.</p>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  )
}

export default function FieldMap() {
  return (
    <section className="field-section" id="results" aria-label="Регионы присутствия">
      <div className="content-wrap field-content">
        <div className="field-stats">
          {statistics.map(([title, caption]) => (
            <div className="stat-tile" key={title}>
              <strong>N</strong>
              <b>{title}</b>
              <span>{caption}</span>
            </div>
          ))}
        </div>
        <MapProvider projection={projection} width={width} height={height}>
          <RegionMap />
        </MapProvider>
      </div>
    </section>
  )
}
