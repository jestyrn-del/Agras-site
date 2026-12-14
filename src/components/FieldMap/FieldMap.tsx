import { geoConicEqualArea } from 'd3-geo'
import { useMemo, useState } from 'react'
import { Geography, MapProvider, useGeographies } from 'react-simple-maps'

import russiaRegions from '../../assets/maps/russia-regions.geojson?url'
import pin from '../../assets/icons/pin.svg'
import close from '../../assets/icons/close.svg'
import chevron from '../../assets/icons/chevron.svg'
import { warehouses } from '../../data/warehouses'
import './FieldMap.css'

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

  return (
    <div className="map-layout">
      <div className="field-map">
        <svg
          className="region-map"
          viewBox={`0 0 ${width} ${height}`}
          role="group"
          aria-label="Регионы России"
        >
          {regions.map(({ geo, id, name }) => (
            <Geography
              key={id}
              geography={geo}
              className="map-region"
              role="button"
              aria-label={name}
              aria-pressed={id === regionId}
              tabIndex={-1}
              fill={fills[id % fills.length]}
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
