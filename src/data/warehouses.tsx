export interface Warehouse {
  id: number
  /** Matches properties.id in russia-regions.geojson. */
  regionId: number
  city: string
  equipment: { model: string; quantity: number }[]
  /** Longitude, latitude */
  coordinates: [number, number]
}

export const warehouses: Warehouse[] = [
  {
    id: 1,
    regionId: 3,
    city: 'Улан-Удэ',
    equipment: [{ model: 'HD580', quantity: 30 }],
    coordinates: [107.584, 51.834],
  },
]
