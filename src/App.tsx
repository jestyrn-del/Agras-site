import './App.css'
import { useLayoutEffect, useRef, useState } from 'react'
import { useCompactHeader, useMobile } from './useMobile'
import CropTreatments from './components/CropTreatments'
import { PartnerLogos } from './components/PartnerLogos'
import { partnerCount } from './partners'

import FieldMap from './components/FieldMap/FieldMap'

import ArrowDown from '../public/Assets/Common-Arrow-Down.svg'

import Logo from '../public/Assets/Common-Logo.svg'
import Max from '../public/Assets/Common-Max.svg'
import Telegram from '../public/Assets/Common-Telegram.svg'

import { Artwork } from './components/Artwork'
import arrow from './assets/icons/arrow.svg'
import chevron from './assets/icons/chevron.svg'
import file from './assets/icons/file.svg'
import menu from './assets/icons/menu.svg'
import close from './assets/icons/close.svg'
import phone from './assets/icons/phone.svg'
import DroneImage from '../public/Assets/Drone-HD-580.svg'

const heroPhantom = `${import.meta.env.BASE_URL}Assets/Hero-Phantom.svg`
const products = Array.from({ length: 8 }, () => ({
  name: 'HD 580',
  model: 'vector AGR',
  tank: '70 л',
  flow: '40 л/мин',
}))

const directions = [
  [
    'Внедрение под ключ',
    'Аудит полей, подбор конфигурации, поставка, регистрация, обучение и сервис. Один договор, один ответственный.',
    'как проходит проект',
  ],
  ['Агродроны Аграс', 'Опрыскивание, внесение удобрений, аэросъёмка', 'смотреть модели'],
  [
    'Прицепные комплекты',
    'Перевозка, хранение, растворный узел, генератор, площадка для пилота. Под\xa0вашу\xa0конфигурацию.',
    'собрать комплект',
  ],
  [
    'Сервис 24/7',
    'Круглосуточный приём заявок, выезд инженера по SLA, склад ЗЧ, подменный борт на время ремонта.',
    'условия сервиса',
  ],
  [
    'Компоненты и запчасти',
    'Аккумуляторы, форсунки, насосы, генераторы, пропеллеры, распылители. Со склада и под заказ.',
    'каталог запчастей',
  ],
  [
    'Обучение пилотов',
    'Курс [N] часов теории и практики на вашей технике. На выходе — сертификат и пилот, готовый работать\xa0самостоятельно.',
    'программа курса',
  ],
]

const problems = [
  [
    'Купили дрон — летать некому',
    'Обучаем пилота вашего хозяйства или предоставляем своего оператора на сезон',
  ],
  [
    'Борт встал в разгар обработки',
    'Сервис 24/7: приём заявки круглосуточно, выезд инженера и подменный дрон на время ремонта',
  ],
  [
    'Не проходит по бюджету и бухгалтерии',
    'Работаем с НДС, оформляем лизинг и готовим документы для субсидии',
  ],
  [
    'Дрон есть, а летать нельзя — не зарегистрирован',
    'Ставим на учёт в Росавиации, оформляем разрешения и ведём полётную документацию',
  ],
]

const processSteps = [
  [
    'Аудит',
    '1–3 дня',
    'Смотрим площади, культуры, рельеф, число обработок. Считаем окупаемость по\xa0вашим\xa0цифрам',
    'расчёт и рекомендация по комплектации',
  ],
  [
    'Подбор и КП',
    '2–5 дней',
    'Подбираем решение под задачу и бюджет. Показываем два-три варианта — от минимального до\xa0оптимального',
    'коммерческое предложение с ценой и сроками',
  ],
  [
    'Поставка и оформление',
    '2–5 дней',
    'Подготавливаем технику, документы, передаём прицепной\xa0комплекс',
    'борт готов к вылету, документы в порядке',
  ],
  [
    'Обучение пилота',
    '5–10 дней',
    'Теория, наземные проверки, практика на вашем поле с\xa0вашими препаратами. Разбираем аварийные ситуации',
    'пилот с сертификатом, самостоятельная работа',
  ],
  [
    'Сервисное сопровождение',
    'постоянно',
    'Плановое ТО, склад ЗЧ, круглосуточная линия, подменный борт. Ведём историю по каждому серийному номеру',
    'техника работает весь сезон',
  ],
]

const cases = [
  [
    'Регион • 5 ГА',
    'пропашные, 5ГА',
    'Хозяйство, регион',
    'Обрабатывали наземным опрыскивателем: [N] проходов, потери от вытаптывания на пропашных до [N]%. Взяли [модель] с прицепом на 2 борта и обучили своего пилота. Итог: обработка за [N] часов вместо [N] дней, экономия [N] ₽ за сезон.',
  ],
  [
    'Регион • 5 ГА',
    'пропашные, 5ГА',
    'Хозяйство, регион, сад',
    'Проблема: техника не заходила в междурядья после дождя. Решение: [модель] + сервисный контракт. Итог: [N] обработок в срок, ни одного простоя дольше [N] часов.',
  ],
  [
    'Регион • Сервисная компания',
    'сервисная',
    'Сервисная компания, [регион]',
    'Взяли четыре борта и два прицепа для работы на сторону. Итог: [N] га за сезон, окупаемость [N] сезона.',
  ],
]

const documents = [
  'Свидетельство ИНН/ОГРН',
  'Дилерские сертификаты',
  'Сертификаты на прицепы',
  'Образец договора оказания услуг',
  'Гарантийные обязательства',
]

const quizOptions = [
  [
    'Купить агродрон',
    'Прицепной комплект',
    'Сервис и ремонт',
    'Обучение пилота',
    'Запчасти и компоненты',
    'Внедрение под ключ — «с нуля, подберите всё»',
  ],
  ['До 300 га', '300–1000 га', '1000–3000 га', 'Больше 3000 га', 'Пока не знаю точно'],
  ['Зерновые', 'Пропашные', 'Свёкла', 'Сады и виноградники', 'Картофель и овощи', 'Другое'],
  ['Опрыскивание СЗР', 'Внесение удобрений (гранулы)', 'Аэросъёмка и карты полей', 'Всё перечисленное'],
  ['Свой сотрудник — нужно обучить', 'Наймём оператора', 'Планируем отдавать на аутсорс', 'Пока не решили'],
  ['Свои средства', 'Лизинг', 'Субсидия или грант', 'Пока считаем бюджет'],
]
const quizQuestions = [
  'Какие услуги или товары вас интересуют?',
  'Какая площадь обработки за сезон?',
  'Что обрабатываете?',
  'Что планируете делать дроном?',
  'Кто будет летать?',
  'Как планируете оплачивать?',
]
const quizTitles = ['Направление', 'Площадь', 'Культуры', 'Задачи', 'Пилот', 'Финансирование']

type NavMenuGroup = {
  title: string
  links: { title: string; href: string }[]
}

type NavLink = {
  id: string
  title: string
  href?: string
  groups?: NavMenuGroup[]
}

const navLinks: NavLink[] = [
  {
    id: 'equipment',
    title: 'оборудование',
    groups: [
      {
        title: '',
        links: [
          { title: 'Агродроны', href: '#models' },
          { title: 'Прицепные комплекты', href: '#trailers' },
          { title: 'Компоненты и запчасти', href: '#directions' },
        ],
      },
    ],
  },
  {
    id: 'service',
    title: 'сервис',
    groups: [
      {
        title: 'Сервис 24/7',
        links: [
          { title: 'SLA и что входит', href: '#directions' },
          { title: 'Выездной ремонт', href: '#callback' },
          { title: 'Заявка на ремонт', href: '#callback' },
        ],
      },
      {
        title: 'Внедрение под ключ',
        links: [
          { title: 'Как проходит проект', href: '#steps' },
          { title: 'Расчёт окупаемости', href: '#calculator' },
          { title: 'Лизинг и финансирование', href: '#callback' },
        ],
      },
    ],
  },
  {
    id: 'training',
    title: 'обучение пилотов',
    groups: [
      {
        title: 'Обучение пилотов',
        links: [
          { title: 'Программа курса', href: '#training' },
          { title: 'Как проходит обучение', href: '#steps' },
          { title: 'Оставить заявку', href: '#callback' },
        ],
      },
    ],
  },
  {
    id: 'cases',
    title: 'кейсы и результаты',
    href: '#cases',
  },
  {
    id: 'company',
    title: 'о компании',
    href: '#team',
    groups: [
      {
        title: 'О компании',
        links: [
          { title: 'Команда', href: '#team' },
          { title: 'Наши партнёры', href: '#partners' },
          { title: 'Документы', href: '#documents' },
        ],
      },
    ],
  },
  {
    id: 'contacts',
    title: 'контакты',
    href: '#contacts',
    groups: [
      {
        title: 'Связаться с нами',
        links: [
          { title: 'Оставить заявку', href: '#callback' },
          { title: 'Telegram', href: 'https://t.me/' },
          { title: 'MAX', href: 'https://max.ru/' },
        ],
      },
    ],
  },
]

// Bind short Russian conjunctions and prepositions to the following word.
function typeset(text: string) {
  return text.replace(
    /(^|[\s(«])([авикосуя]|во|со|но|да|за|на|по|до|из|от|об|не|ни|то|или|для|под|при|без|как|над|что|через) +(?=\S)/giu,
    '$1$2\u00a0',
  )
}

function SectionTitle({ children, description }: { children: string; description?: string }) {
  return (
    <div className="section-title">
      <h2>{typeset(children)}</h2>
      {description && <p>{typeset(description)}</p>}
    </div>
  )
}

function Navigation({ drawer = false }: { drawer?: boolean }) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(drawer ? 'equipment' : null)

  return (
    <nav
      className={drawer ? 'drawer-nav' : 'site-nav'}
      aria-label="Основная навигация"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !drawer) setActiveDropdown(null)
      }}
    >
      {navLinks.map((item) => {
        // On small screens the company and contact entries go directly to their sections.
        const groups = drawer && item.href ? undefined : item.groups
        const isOpen = activeDropdown === item.id

        return (
          <div className="nav-item" key={item.id}>
            {groups ? (
              <>
                <button
                  className="site-nav-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`nav-panel-${item.id}`}
                  onClick={() => setActiveDropdown(isOpen ? null : item.id)}
                >
                  {item.title}
                  <img src={ArrowDown} alt="" />
                </button>
                <div
                  className={`nav-dropdown nav-dropdown--${item.id}`}
                  id={`nav-panel-${item.id}`}
                  hidden={!isOpen}
                >
                  {groups.map((group, index) => (
                    <div className="nav-dropdown-group" key={`${item.id}-${index}`}>
                      {group.title && (!drawer || groups.length > 1) && (
                        <span className="nav-dropdown-heading">{group.title}</span>
                      )}
                      {group.links.map((link) => (
                        <a href={link.href} key={link.title} onClick={() => setActiveDropdown(null)}>
                          {link.title}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <a className="site-nav-link" href={item.href} onClick={() => setActiveDropdown(null)}>
                {item.title}
              </a>
            )}
          </div>
        )
      })}
    </nav>
  )
}

function HeaderContacts({ drawer = false }: { drawer?: boolean }) {
  return (
    <div className={drawer ? 'drawer-contacts' : 'header-actions'}>
      <a className="social-link" href="https://t.me/">
        <img src={Telegram} alt="Telegram" />
      </a>
      <a className="social-link" href="https://max.ru/">
        <img src={Max} alt="MAX" />
      </a>
      {drawer && (
        <a className="social-link" href="#callback">
          <img src={phone} alt="Заказать обратный звонок" />
        </a>
      )}
    </div>
  )
}

function HeroActions({ drawer = false }: { drawer?: boolean }) {
  return (
    <div className={drawer ? 'drawer-actions' : 'hero-buttons'}>
      <a className="button button-lime" href="#callback">
        получить консультацию
      </a>
      <a className="button button-dark" href="#models">
        в каталог
      </a>
    </div>
  )
}

function MenuDrawer() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const dismiss = () => dialog.current?.close()

  useLayoutEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="header-menu"
        aria-haspopup="dialog"
        aria-label="Открыть меню"
        onClick={() => setOpen(true)}
      >
        <img src={menu} alt="" />
      </button>
      <dialog
        className="menu-dialog"
        id="header-menu"
        aria-label="Меню"
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            (event.target instanceof Element && event.target.closest('a'))
          )
            dismiss()
        }}
      >
        {open && (
          <div className="menu-panel">
            <button type="button" className="menu-close" aria-label="Закрыть меню" onClick={dismiss}>
              <img src={close} alt="" />
            </button>
            <Navigation drawer />
            <HeaderContacts drawer />
            <HeroActions drawer />
          </div>
        )}
      </dialog>
    </>
  )
}

function Header() {
  const compact = useCompactHeader()
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Аграс, на главную">
        <img src={Logo} alt="Аграс" />
      </a>
      {compact ? <MenuDrawer /> : <Navigation />}
      <HeaderContacts />
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <Header />
      <div className="hero-background">
        <div className="hero-background-frame" />

        <div className="hero-background-card">
          <p>С НДС</p>
          <p>В наличии</p>
          <p>В лизинг</p>
          <p>Регистрация в РосАвиации</p>
        </div>
      </div>
      <div className="hero-content">
        <p className="hero-overline">Внедряем агродроны под ключ — от подбора до сервиса 24/7</p>
        <div className="hero-title-wrap">
          <h1>
            <span>агро-</span>
            <span>тех</span>
          </h1>
          <div className="hero-caption">
            АГРОДРОНЫ
            <br />
            ДЛЯ ВАШЕГО
            <br />
            БИЗНЕСА
          </div>
        </div>
        <div className="hero-bottom">
          <HeroActions />
        </div>
      </div>
      <div className="hero-drone">
        <img src={heroPhantom} alt="Агродрон" />
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <article className="product-card">
      <div className="product-topline">
        <span>{product.name}</span>
        <span>{product.model}</span>
      </div>
      <div className="product-image">
        <img src={DroneImage} alt={product.name} />
      </div>
      <div className="product-specs">
        <span>
          Объём бака: <b>{product.tank}</b>
        </span>
        <span>
          Максимальный вылив: <b>{product.flow}</b>
        </span>
        <span>
          Цена с НДС: <b>По запросу</b>
        </span>
      </div>
      <div className="product-actions">
        <a className="button button-pale" href="#callback">
          подробнее
        </a>
        <a className="button button-lime" href="#callback">
          оставить заявку
        </a>
      </div>
    </article>
  )
}

function Models() {
  const [showAll, setShowAll] = useState(false)
  const visibleProducts = showAll ? products : products.slice(0, 4)
  return (
    <section className="section-band models-section" id="models">
      <div className="content-wrap">
        <SectionTitle>ТОП моделей</SectionTitle>
        <div className="product-grid">
          {visibleProducts.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
        <button className="button button-dark show-all" type="button" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Свернуть каталог' : 'Все модели'}
        </button>
      </div>
    </section>
  )
}

function Directions() {
  return (
    <section className="section-band directions-section" id="directions">
      <div className="content-wrap">
        <SectionTitle description="Которые закрывают весь цикл — от выбора борта до ремонта в разгар сезона.">
          Шесть направлений
        </SectionTitle>
        <div className="direction-grid">
          {directions.map(([title, text, action], index) => (
            <article
              className={`direction-card direction-${index + 1}`}
              id={index === 5 ? 'training' : undefined}
              key={title}
            >
              <span className="direction-number">{index + 1}</span>
              <h3>{typeset(title)}</h3>
              <p>
                {typeset(text)}
                {index < 2 && (
                  <span className="direction-detail">
                    {typeset(
                      'N моделей в наличии — от компактных для садов до флагманов на 40+ литров. С НДС, с регистрацией.',
                    )}
                  </span>
                )}
                {index === 4 && <span className="direction-detail">Доставка [N] дней.</span>}
              </p>
              <a href={['#steps', '#models', '#trailers'][index] ?? '#callback'}>{action}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Situations() {
  return (
    <section className="situations-section" id="situations">
      <div className="content-wrap situations-content">
        <SectionTitle description="У нас есть регламент на каждую.">
          Четыре ситуации, из-за которых агродрон простаивает
        </SectionTitle>
        <div className="problem-solution-head">
          <span>Проблема</span>
          <span>Решение</span>
        </div>
        <div className="problem-grid">
          {problems.map(([problem, solution]) => (
            <article className="problem-row" key={problem}>
              <p>{typeset(problem)}</p>
              <p>{typeset(solution)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Trailer() {
  const mobile = useMobile()
  const trailers = [
    ['Базовый', '1 борт', 'Для небольших площадей и работы в одиночку'],
    ['Стандарт', '2 борта', 'Растворный узел, генератор, площадка пилота'],
    ['Максимум', '4 борта', 'Для сервисных бригад и крупных хозяйств'],
  ]
  return (
    <section className="section-band trailer-section" id="trailers">
      <div className="content-wrap">
        <SectionTitle description="Стандартный комплекс перевозит и хранит два агродрона. Делаем варианты на один и на четыре.">
          Прицепные комплекты
        </SectionTitle>
        <div className="trailer-grid">
          <p className="trailer-intro">
            {mobile && 'Мы не перепродаём чужие прицепы — варим и собираем свои. '}Подберём конфигурацию под
            вашу задачу: число бортов, растворный узел, отсек под генератор, площадку для пилота на крыше.
          </p>
          {trailers.map(([name, count, text]) => (
            <article className="trailer-card" key={name}>
              <h3>
                {name}
                <br />
                {count}
              </h3>
              <p>{typeset(text)}</p>
              <div className="product-actions">
                <a className="button button-pale" href="#quiz">
                  подобрать
                </a>
                <a className="button button-lime" href="#callback">
                  оставить заявку
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[][]>(() => quizQuestions.map(() => []))
  const selected = answers[step] ?? []
  const shortcut = answers[0].length === 1 && quizOptions[0].slice(2, 5).includes(answers[0][0])
  function setSelected(values: string[]) {
    setAnswers(answers.map((answer, index) => (step === index ? values : answer)))
  }
  function back() {
    setStep(shortcut ? 0 : step - 1)
  }
  const isComplete = step === quizQuestions.length
  return (
    <section className="quiz-section" id="quiz">
      <div className="quiz-moss" aria-hidden="true">
        <div />
      </div>
      <div className="content-wrap">
        <SectionTitle description="Которые закрывают весь цикл — от выбора борта до ремонта в разгар сезона">
          Подберём персональное решение под ваши цели за 7 вопросов
        </SectionTitle>
        <div className="quiz-panel">
          {isComplete ? (
            <div className="quiz-complete">
              <h3>Ваше персональное решение</h3>
              <p>
                {typeset(
                  answers
                    .slice(0, shortcut ? 1 : 6)
                    .flat()
                    .join(' · '),
                )}
              </p>
              <ContactForm compact quiz />
              <button type="button" onClick={back}>
                Назад
              </button>
            </div>
          ) : (
            <>
              <div className="quiz-heading">
                <span className="quiz-progress">
                  {step + 1}
                  <i>/7</i>
                </span>
                <div>
                  <span className="section-kicker">{quizTitles[step]}</span>
                  <h3>{typeset(quizQuestions[step])}</h3>
                </div>
              </div>
              <div className="quiz-options">
                {quizOptions[step].map((option) => (
                  <label
                    className={selected.includes(option) ? 'quiz-option is-selected' : 'quiz-option'}
                    key={option}
                  >
                    <input
                      type="checkbox"
                      checked={selected.includes(option)}
                      onChange={(event) =>
                        setSelected(
                          event.target.checked
                            ? [...selected, option]
                            : selected.filter((item) => item !== option),
                        )
                      }
                    />

                    {typeset(option)}
                  </label>
                ))}
              </div>
              <div className="quiz-footer">
                {step === 0 ? (
                  <a href="#callback">Задать вопрос без анкеты</a>
                ) : (
                  <button type="button" onClick={back}>
                    Назад
                  </button>
                )}
                <button
                  type="button"
                  className="button button-lime"
                  onClick={() => setStep(shortcut ? quizQuestions.length : step + 1)}
                >
                  Дальше <img src={arrow} alt="" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Payback({ saving, price, example }: { saving: number | null; price: number; example: boolean }) {
  if (example)
    return (
      <>
        <h3 className="section-kicker">Окупаемость · пример</h3>
        <output className="saving-value">2,7 сезона</output>
        <p>
          {typeset(
            'Чтобы рассчитать свой срок окупаемости, укажите цену подрядчика, затем расходы на обработку своим дроном и стоимость техники. В площадь за сезон включите все проходы.',
          )}
        </p>
      </>
    )
  function formatPayback() {
    if (saving === null) return 'Введите данные'
    if (saving <= 0) return 'Нет экономии'
    if (price <= 0) return 'Введите данные'
    const seasons = price / saving
    if (seasons < 0.1) return 'Менее 0,1 сезона'
    const value = Math.round(seasons * 10) / 10
    const plural = new Intl.PluralRules('ru').select(value)
    const unit = plural === 'one' ? 'сезон' : plural === 'many' ? 'сезонов' : 'сезона'
    return `${value.toLocaleString('ru-RU')} ${unit}`
  }
  return (
    <>
      <h3 className="section-kicker">Окупаемость</h3>
      <output className="saving-value" htmlFor="area-range contractor-cost drone-cost purchase-price">
        {formatPayback()}
      </output>
      <p>
        {typeset(
          saving === null || price <= 0
            ? 'Укажите цену подрядчика, затем расходы на обработку своим дроном и стоимость техники. В площадь за сезон включите все проходы.'
            : `Разница в затратах за сезон составляет ${saving.toLocaleString('ru-RU')} ₽. За 5 сезонов с учётом покупки техники — ${(saving * 5 - price).toLocaleString('ru-RU')} ₽. Оценка не учитывает потери урожая.`,
        )}
      </p>
    </>
  )
}

function Calculator() {
  const [purchasePrice, setPurchasePrice] = useState('')
  const minArea = 100
  const maxArea = 5000
  const [hectares, setHectares] = useState(3000)
  const [selectedCrops, setSelectedCrops] = useState<string[]>([
    'Пропашные (кукуруза, подсолнечник)',
    'Свёкла',
    'Картофель и овощи',
  ])
  const [contractorCost, setContractorCost] = useState('')
  const [droneCost, setDroneCost] = useState('')
  const costDifference = Number(contractorCost) - Number(droneCost)
  const hasCosts =
    contractorCost !== '' && droneCost !== '' && Number(contractorCost) >= 0 && Number(droneCost) >= 0
  const estimatedSaving = Math.round(hectares * costDifference)
  const droneCostField = (
    <label className="text-input-label">
      Стоимость обработки своим дроном, <span className="cost-unit">₽/га</span>
      <input
        type="number"
        inputMode="decimal"
        step="any"
        placeholder="Введите данные"
        min="0"
        id="drone-cost"
        value={droneCost}
        onChange={(event) => setDroneCost(event.target.value)}
      />
    </label>
  )
  return (
    <section className="calculator-section" id="calculator">
      <div className="content-wrap">
        <SectionTitle>Посчитайте, за сколько окупится ваш агродрон</SectionTitle>
        <div className="calculator-layout">
          <div className="calculator-controls">
            <label className="control-label" htmlFor="area-range">
              <span>1. Площадь обработки за сезон, га</span>
              <strong>{hectares.toLocaleString('ru-RU')} га</strong>
            </label>
            <input
              id="area-range"
              className="area-range"
              type="range"
              min={minArea}
              max={maxArea}
              step="100"
              value={hectares}
              onChange={(event) => setHectares(Number(event.target.value))}
            />
            <div className="range-labels">
              <span>{minArea}</span>
              <span>{maxArea.toLocaleString('ru-RU')}</span>
            </div>
            <fieldset className="crop-field">
              <legend>2. Культуры</legend>
              {[
                'Зерновые',
                'Пропашные (кукуруза, подсолнечник)',
                'Свёкла',
                'Сады и виноградники',
                'Картофель и овощи',
              ].map((crop) => (
                <label key={crop}>
                  <input
                    type="checkbox"
                    checked={selectedCrops.includes(crop)}
                    onChange={(event) =>
                      setSelectedCrops(
                        event.target.checked
                          ? [...selectedCrops, crop]
                          : selectedCrops.filter((item) => item !== crop),
                      )
                    }
                  />
                  {crop}
                </label>
              ))}
            </fieldset>
            <CropTreatments crops={selectedCrops} />

            <label className="text-input-label">
              4. Цена обработки 1 га подрядчиком, ₽
              <input
                type="number"
                inputMode="decimal"
                step="any"
                placeholder="Введите данные"
                min="0"
                id="contractor-cost"
                value={contractorCost}
                onChange={(event) => setContractorCost(event.target.value)}
              />
            </label>
            <fieldset className="crop-field">
              <legend>5. Что уже есть</legend>
              {[
                'Ничего, обрабатываем подрядчиком',
                'Свой опрыскиватель и механик',
                'Есть пилот, нужен только борт',
              ].map((option, index) => (
                <label key={option}>
                  <input type="radio" name="equipment" defaultChecked={index === 0} />
                  {typeset(option)}
                </label>
              ))}
            </fieldset>
            {contractorCost !== '' && (
              <>
                {droneCostField}
                <label className="text-input-label">
                  Стоимость техники, ₽
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    min="0"
                    id="purchase-price"
                    placeholder="Введите данные"
                    value={purchasePrice}
                    onChange={(event) => setPurchasePrice(event.target.value)}
                  />
                </label>
              </>
            )}
          </div>
          <aside className="calculator-result">
            <Payback
              example={contractorCost === '' && hectares === 3000}
              saving={hasCosts ? estimatedSaving : null}
              price={Number(purchasePrice)}
            />
            <ContactForm compact />
          </aside>
        </div>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="section-band steps-section" id="steps">
      <div className="content-wrap">
        <SectionTitle description="От заявки до первого вылета — [N] недель">
          Как проходит внедрение полного цикла
        </SectionTitle>
        <div className="steps-grid">
          {processSteps.map(([title, duration, text, result], index) => (
            <article className="step-item" key={title}>
              <span className="step-number">{index + 1}</span>
              <div>
                <div className="step-title">
                  <h3>{typeset(title)}</h3>
                  <span>{duration}</span>
                </div>
                <p>{typeset(text)}</p>
                <strong>Результат:</strong>
                <span>{typeset(result)}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="steps-actions">
          <a className="button button-lime" href="#callback">
            запросить расчет
          </a>
          <a className="button button-dark" href="#documents">
            скачать типовой план внедрения
          </a>
        </div>
      </div>
    </section>
  )
}

function Cases() {
  return (
    <section className="section-band cases-section" id="cases">
      <div className="content-wrap">
        <SectionTitle description="Три проекта с цифрами до и после">
          Как это работает у наших клиентов
        </SectionTitle>
        <div className="cases-grid">
          {cases.map(([label, category, title, text], index) => (
            <article className="case-card" key={title}>
              <div className={`case-visual case-visual-${index}`}>
                <span>{label}</span>
                <div className="case-icons" aria-hidden="true" />
              </div>
              <div className="case-copy">
                <span className="case-category">{category}</span>
                <h3>{typeset(title)}</h3>
                <p>{typeset(text)}</p>
                <a href="#callback">Подробнее </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Partners() {
  const mobile = useMobile()
  const [offset, setOffset] = useState(0)
  return (
    <section className="partners-section" id="partners">
      <div className="content-wrap">
        <SectionTitle>Наши партнёры</SectionTitle>
        {mobile ? (
          <PartnerLogos />
        ) : (
          <div className="carousel">
            <button
              type="button"
              aria-label="Назад"
              onClick={() => setOffset((offset + partnerCount - 1) % partnerCount)}
            >
              <img src={chevron} alt="" />
            </button>
            <PartnerLogos offset={offset} />
            <button type="button" aria-label="Вперёд" onClick={() => setOffset((offset + 1) % partnerCount)}>
              <img src={chevron} alt="" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function Team() {
  const roles = [
    ['Иванов Иван Иванович', 'руководитель направления', 'Считает окупаемость и подбирает решение'],
    ['Иванов Иван Иванович', 'сервисный инженер', 'Считает окупаемость и подбирает решение'],
    ['Иванов Иван Иванович', 'пилот-инструктор', 'Обучает и принимает экзамен'],
  ]
  return (
    <section className="section-band team-section" id="team">
      <div className="content-wrap">
        <SectionTitle>Команда</SectionTitle>
        <div className="team-grid">
          {roles.map(([name, role, description], index) => (
            <article className="team-card" key={name}>
              <div className={`team-portrait portrait-${index}`} />
              <h3>{name}</h3>
              <p>{typeset(role)}</p>
              <span>{description}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Blog() {
  const mobile = useMobile()
  const touchStart = useRef<[number, number] | null>(null)
  const [offset, setOffset] = useState(0)
  const articles = [
    [
      'Документы • 7 мин',
      'Регистрация агродрона в Росавиации: пошагово, с перечнем документов',
      'Что готовить заранее и сколько занимает по срокам.',
    ],
    [
      'Выбор техники • 5 мин',
      'Как подобрать агродрон под площадь и культуру',
      'Разбираем важные параметры бака, производительности и комплектации.',
    ],
    [
      'Сервис • 6 мин',
      'Как подготовить технику к сезону обработок',
      'Чек-лист технического обслуживания перед первым вылетом.',
    ],
  ] as const
  return (
    <section className="blog-section" id="blog">
      <div className="content-wrap">
        <SectionTitle>Блог</SectionTitle>
        <div className="carousel">
          <button
            type="button"
            aria-label="Назад"
            onClick={() => setOffset((offset + articles.length - 1) % articles.length)}
          >
            <img src={mobile ? arrow : chevron} alt="" />
          </button>
          <div
            className="blog-grid"
            aria-live={mobile ? 'polite' : undefined}
            onTouchStart={(event) => {
              const t = event.touches[0]
              touchStart.current = mobile && event.touches.length === 1 ? [t.clientX, t.clientY] : null
            }}
            onTouchCancel={() => {
              touchStart.current = null
            }}
            onTouchEnd={(event) => {
              const start = touchStart.current
              if (!start) return
              touchStart.current = null
              const dx = event.changedTouches[0].clientX - start[0]
              const dy = event.changedTouches[0].clientY - start[1]
              if (Math.abs(dx) > Math.max(45, Math.abs(dy)))
                setOffset((index) => (index + (dx < 0 ? 1 : -1) + articles.length) % articles.length)
            }}
          >
            {[...articles.slice(offset), ...articles.slice(0, offset)].map(([category, title, text]) => (
              <article className="blog-card" key={title}>
                <div className="blog-visual" aria-hidden="true" />{' '}
                <div className="blog-copy">
                  <span>{category}</span>
                  <h3>{typeset(title)}</h3>
                  <p>{typeset(text)}</p>
                  <a href="#callback">
                    Читать <img src={arrow} alt="" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <button type="button" aria-label="Вперёд" onClick={() => setOffset((offset + 1) % articles.length)}>
            <img src={mobile ? arrow : chevron} alt="" />
          </button>
        </div>
      </div>
    </section>
  )
}

function Documents() {
  return (
    <section className="documents-section" id="documents">
      <div className="content-wrap">
        <SectionTitle>Документы</SectionTitle>
        <div className="document-list">
          {documents.map((document) => (
            <a href="#callback" key={document}>
              <span>{document}</span>
              <span className="download-icon">
                <img src={file} alt="" />
                PDF
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactForm({ compact = false, quiz = false }: { compact?: boolean; quiz?: boolean }) {
  const suffix = quiz ? '-quiz' : compact ? '-compact' : ''
  const [prepared, setPrepared] = useState(false)
  const [channel, setChannel] = useState('')
  return (
    <form
      className={compact ? 'contact-form compact-form' : 'contact-form'}
      onChange={() => setPrepared(false)}
      onSubmit={(event) => {
        event.preventDefault()
        setPrepared(true)
      }}
    >
      <label className="sr-only" htmlFor={'name' + suffix}>
        Ваше имя
      </label>
      <input autoComplete="name" id={'name' + suffix} name="name" placeholder="Ваше имя" required />
      <select
        name="channel"
        aria-label="Удобный способ связи"
        required
        value={channel}
        onChange={(event) => setChannel(event.target.value)}
      >
        <option value="" disabled>
          Удобный способ связи
        </option>
        <option>Телефон</option>
        <option>Электронная почта</option>
        <option>Telegram</option>
      </select>
      {channel && (
        <>
          <label className="sr-only" htmlFor={'contact' + suffix}>
            {channel}
          </label>
          <input
            id={'contact' + suffix}
            name="contact"
            type={channel === 'Электронная почта' ? 'email' : channel === 'Телефон' ? 'tel' : 'text'}
            autoComplete={
              channel === 'Телефон' ? 'tel' : channel === 'Электронная почта' ? 'email' : undefined
            }
            placeholder={channel}
            required
          />
        </>
      )}
      {!compact && (
        <div className="form-row">
          <input
            name="area"
            aria-label="Площадь, га"
            type="number"
            inputMode="numeric"
            min="1"
            placeholder="Площадь, га"
          />

          <select aria-label="Регион" name="region" defaultValue="">
            <option value="" disabled>
              Регион
            </option>
            <option>Центральный</option>
            <option>Южный</option>
            <option>Приволжский</option>
            <option>Другой регион</option>
          </select>
        </div>
      )}
      <label className="consent">
        <input type="checkbox" required />
        <span>
          Нажимая кнопку, вы соглашаетесь с <a href="#privacy">политикой конфиденциальности</a> и 
          <a href="#personal-data">политикой обработки персональных данных</a>. Не передаём контакты третьим
          лицам.
        </span>
      </label>
      <button className="button button-lime" type="submit">
        {quiz ? 'Получить расчёт' : compact ? 'Получить точный расчёт' : 'Запросить расчёт'}{' '}
      </button>
      {prepared && (
        <p className="form-success" role="status">
          Данные заполнены. Отправка заявок с сайта пока не подключена.
        </p>
      )}
    </form>
  )
}

function Callback() {
  return (
    <section className="callback-section" id="callback">
      <div className="content-wrap callback-layout">
        <div>
          <h2>Пришлём расчёт по вашим площадям</h2>
          <p>
            {typeset(
              'Заполните три поля — подготовим комплектацию, стоимость и срок окупаемости в течение 1 рабочего дня',
            )}
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="content-wrap">
        <div className="footer-main">
          <div className="footer-about">
            <a className="brand" href="#home">
              <img src={Logo} alt="Аграс" />
            </a>

            <strong className="footer-caption">Агродроны для вашего бизнеса</strong>
            <p>
              {typeset(
                'Внедрение агродронов под ключ: подбор, прицепные комплекты собственного производства, обучение пилотов, сервис 24/7',
              )}
            </p>
          </div>

          <div className="footer-column">
            <strong>Оборудование</strong>
            <a href="#models">Агродроны</a>
            <a href="#trailers">Прицепные комплексы</a>
            <a href="#directions">Компоненты и запчасти</a>
            <a href="#callback">Лизинг</a>
          </div>

          <div className="footer-column">
            <strong>Услуги</strong>
            <a href="#directions">Сервис 24/7</a>
            <a href="#directions">Обучение пилотов</a>
            <a href="#steps">Внедрение под ключ</a>
            <a href="#calculator">Калькулятор</a>
          </div>

          <div className="footer-column">
            <strong>Компания</strong>
            <a href="#team">О нас</a>
            <a href="#cases">Кейсы</a>
            <a href="#blog">Блог</a>
            <a href="#documents">Документы</a>
          </div>

          <div className="footer-details">
            <span>ООО «…»</span>
            <span>
              ИНН / ОГРН
              <br />
              КПП
              <br />
              Юр. адрес
            </span>
            <span>Режим работы</span>
            <a href="#callback">Телефон</a>
            <a href="#callback">Почта</a>
            <a href="#office-map">Адрес офиса</a>
          </div>
          <div className="header-actions">
            <a href="https://t.me/">
              <img src={Telegram} alt="Telegram" />
            </a>
            <a href="https://max.ru/">
              <img src={Max} alt="MAX" />
            </a>
          </div>
        </div>
        <div className="office-map" id="office-map">
          карта
        </div>
        <div className="footer-bottom">
          <span>2026 Все права защищены</span>
          <a id="privacy" href="#documents">
            Политика конфиденциальности
          </a>
          <a id="personal-data" href="#documents">
            Политика обработки персональных данных
          </a>
          <span>Сайт не является публичной офертой</span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <main className="page">
      <Hero />
      <Models />
      <FieldMap />

      <Directions />
      <Situations />
      <Trailer />
      <Quiz />
      <Steps />
      <Calculator />
      <Cases />
      <Partners />
      <Team />
      <Documents />
      <Blog />
      <Callback />
      <Footer />
    </main>
  )
}

export default App
