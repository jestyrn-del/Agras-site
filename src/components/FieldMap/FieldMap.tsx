import { geoConicEqualArea } from 'd3-geo'
import { useState } from 'react'

import { ComposableMap, Geographies, Geography } from 'react-simple-maps'

import russiaRegions from '../../assets/maps/russia-regions.geojson?url'
import { warehouses } from '../../data/warehouses'

import './FieldMap.css'

// Projection fitted to russia-regions.geojson in a 1200 × 608 viewBox.
const projection = geoConicEqualArea()
  .rotate([-100, 0])
  .parallels([50, 70])
  .translate([658.456, 801.575])
  .scale(853.103)

function FieldMap() {
  const [selectedWarehouse, setSelectedWarehouse] = useState<number | null>(warehouses[0]?.id ?? null)

  const activeWarehouse = warehouses.find((warehouse) => warehouse.id === selectedWarehouse)

  return (
    <section className="field-section" id="results">
      <div className="content-wrap field-content">
        {/* Статистика */}
        <div className="field-stats">
          {[
            ['N', 'хозяйств', 'работают на нашей технике'],
            ['N', 'гектар', 'обработано за сезон'],
            ['N', 'лет', 'на рынке агротехники'],
            ['N', 'часов', 'среднее время выезда сервиса'],
            ['N', 'позиций', 'ходовых запчастей на складе'],
          ].map(([value, title, caption]) => (
            <div className="stat-tile" key={title}>
              <strong>{value}</strong>
              <b>{title}</b>
              <span>{caption}</span>
            </div>
          ))}
        </div>

        <div className="field-map">
          {/* Карта регионов */}
          <ComposableMap projection={projection} width={1200} height={608}>
            <Geographies geography={russiaRegions}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.properties?.id}
                    geography={geo}
                    fill={['#baca74', '#acbf60', '#cbd985', '#a5b958'][(geo.properties?.id ?? 0) % 4]}
                    stroke="#FFFFFF"
                    strokeWidth={0.5}
                  />
                ))
              }
            </Geographies>
          </ComposableMap>

          {/* HTML-пины поверх карты */}
          {warehouses.map((warehouse) => {
            const point = projection(warehouse.coordinates)
            if (!point) return null
            return (
              <button
                key={warehouse.id}
                type="button"
                style={{ left: point[0] / 12 + '%', top: (point[1] / 608) * 100 + '%' }}
                className={`map-pin ${selectedWarehouse === warehouse.id ? 'map-pin--active' : ''}`}
                aria-label={`Склад: ${warehouse.city}`}
                aria-pressed={selectedWarehouse === warehouse.id}
                onClick={() => setSelectedWarehouse(warehouse.id)}
              />
            )
          })}

          {/* Карточка выбранного склада */}
          {activeWarehouse && (
            <div className="map-tooltip">
              <button
                className="map-tooltip-close"
                type="button"
                onClick={() => setSelectedWarehouse(null)}
                aria-label="Закрыть информацию"
              >
                ×
              </button>

              <span className="map-tooltip-label">Регион присутствия</span>

              <h3>{activeWarehouse.region}</h3>

              <p>
                <span>Город / посёлок</span>
                <strong>{activeWarehouse.city}</strong>
              </p>

              <div className="map-tooltip-equipment">
                <span>Задействованная техника</span>

                {activeWarehouse.equipment.map((item) => (
                  <strong key={item.model}>{`${item.quantity} ед. ${item.model}`}</strong>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default FieldMap
