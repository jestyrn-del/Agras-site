// All six Figma exports share this 1406 × 488 sheet.
export const companyLogos = {
  agroDrone: { name: 'АгроДрон Про', viewBox: '118 149 234 249' },
  agroPlaner: { name: 'Агропланер', viewBox: '350 184 177 188' },
  agroSputnik: { name: 'AgroSputnik', viewBox: '547 186 177 188' },
  agroSphere: { name: 'Агросфера', viewBox: '746 184 177 188' },
  albatros: { name: 'Альбатрос', viewBox: '945 192 177 188' },
  lipeck: { name: 'Липецкоблснаб', viewBox: '1146 181 177 188' },
} as const
export type CompanyLogoName = keyof typeof companyLogos
export const partners = Object.keys(companyLogos) as CompanyLogoName[]
export const partnerCount = partners.length
