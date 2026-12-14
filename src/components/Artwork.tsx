import AgroDrone from '../../public/Assets/Company-AgroDrone.svg';
import AgroPlaner from '../../public/Assets/Company-AgroPalner.svg';
import AgroSputnik from '../../public/Assets/Company-AgroSput.svg';
import AgroSphere from '../../public/Assets/Company-AgroSphere.svg';
import Albatros from '../../public/Assets/Company-Albatros.svg';
import Lipeck from '../../public/Assets/Company-Lipeck.svg';

const companyLogos = {
  agroDrone: AgroDrone,
  agroPlaner: AgroPlaner,
  agroSputnik: AgroSputnik,
  agroSphere: AgroSphere,
  albatros: Albatros,
  lipeck: Lipeck,
} as const;

// Decorative vector artwork. Each pictogram is paired with its text in the page.
const paths = {
  drone: (
    <>
      <path d="M7 27h13l5 4h14l5-4h13M10 27v-6m44 6v-6M3 19h14m30 0h14M21 31l-4 15h7m19-15 4 15h-7" />
      <path d="m23 25 4-5h10l4 5-4 12H27Z" fill="#e2ef8a" />
      <path d="M29 26h6M10 30v4m44-4v4M7 39l-2 4m8-4 2 4m34 0 2-4m6 0 2 4" />
    </>
  ),
  agreement: (
    <>
      <path d="M16 8h23l11 11v36H16Zm23 0v12h11M23 18h8m-8 9h19m-19 6h12" />
      <circle cx="41" cy="44" r="11" fill="#e2ef8a" />
      <path d="m36 44 3 3 7-7" />
    </>
  ),
  tools: (
    <>
      <path
        d="M51 11a13 13 0 0 0-17 16L11 48a5 5 0 0 0 7 7l21-23a13 13 0 0 0 16-17l-9 9-6-5Z"
        fill="#e2ef8a"
      />
      <path d="M17 20 9 16l-3-7 3-3 7 3 4 8 9 9m5 14 14 14a5 5 0 0 0 7-7L41 34M16 50l1-1" />
    </>
  ),
  plant: (
    <>
      <path d="M32 50V26m-16 29q16-10 32 0" />
      <path d="M32 43Q11 43 9 22q20-1 23 21ZM32 30Q31 10 55 8q0 21-23 22Z" fill="#e2ef8a" />
      <path d="m32 43-12-11m12-2 12-12" />
    </>
  ),
  course: (
    <>
      <path d="m4 24 28-14 28 14-28 14Z" fill="#e2ef8a" />
      <path d="M14 30v14q18 14 36 0V30m7-4v19" />
    </>
  ),
  grain: (
    <>
      <path d="M32 59V25m0 1q-11-9 0-21 11 12 0 21Z" />
      <path
        d="M32 39Q16 38 16 21q16 4 16 18Zm0 0q16-1 16-18-16 4-16 18Zm0 15Q16 53 16 36q16 4 16 18Zm0 0q16-1 16-18-16 4-16 18Z"
        fill="#e2ef8a"
      />
    </>
  ),
  calculator: (
    <>
      <rect x="13" y="6" width="38" height="52" rx="6" />
      <rect x="20" y="13" width="24" height="11" rx="2" fill="#e2ef8a" />
      <path d="M21 32h3m6 0h3m8 0h2M21 40h3m6 0h3m8 0h2M21 48h3m6 0h13" />
    </>
  ),
  orchard: (
    <>
      <path d="M32 55V31m-7 3 7 7 8-7m-17 21h18" />
      <path d="M24 45C9 45 9 28 16 24c-1-8 6-16 16-16s17 8 16 16c7 4 7 21-8 21" />
      <circle cx="25" cy="23" r="3" />
      <circle cx="39" cy="27" r="3" />
    </>
  ),
  hangar: (
    <>
      <path d="M7 53V24l25-13 25 13v29Zm-4-31L32 7l29 15" />
      <path d="M18 53V29h28v24M18 35h28m-28 6h28m-28 6h28M29 20h6" />
    </>
  ),
}
export type CompanyLogoName = keyof typeof companyLogos;

export type ArtworkName =
  | keyof typeof paths
  | CompanyLogoName;

export function Artwork({ name }: { name: ArtworkName }) {
  // Отображение логотипов компаний
  if (name in companyLogos) {
    return (
      <img
        src={companyLogos[name as CompanyLogoName]}
        alt=""
        aria-hidden="true"
        className="artwork artwork--company"
        loading="lazy"
      />
    );
  }

  // Отображение существующих SVG-иконок
  return (
    <svg
      aria-hidden="true"
      className="artwork"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name as keyof typeof paths]}
    </svg>
  );
}
