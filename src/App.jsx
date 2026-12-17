import { useEffect, useMemo, useRef, useState } from 'react'
import catalog from './data/catalog.json'
import './App.css'

const products = catalog.products
const categories = catalog.categories
const sourceCategories = catalog.sourceCategories || []
const primaryPhone = '+919820874881'
const whatsappNumber = '919820874881'
const fallbackImage = '/assets/products/super-duplex-s32950-round-bar-9914862.webp'

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function whatsappLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

function productLink(product) {
  return `/products/${product.slug}`
}

function categoryLink(category) {
  return `/products/category/${category.slug}`
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const element = useRef(null)

  useEffect(() => {
    const node = element.current
    if (!node) return undefined

    if (!('IntersectionObserver' in window)) {
      node.classList.add('is-visible')
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible')
          observer.unobserve(node)
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={element}
      className={`reveal ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function Wordmark({ inverse = false }) {
  return (
    <a className={`wordmark ${inverse ? 'wordmark--inverse' : ''}`} href="/" aria-label="Dinkar Alloys home">
      <span className="wordmark__symbol" aria-hidden="true">
        D<span>A</span>
      </span>
      <span className="wordmark__type">
        <strong>DINKAR</strong>
        <small>ALLOYS · MUMBAI</small>
      </span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-topline">
        <div className="container header-topline__inner">
          <span>Industrial metals · bars · sheets · fittings</span>
          <span className="header-topline__location">Mumbai, Maharashtra · India</span>
        </div>
      </div>
      <div className="container header-main">
        <Wordmark />
        <button
          className={`menu-toggle ${menuOpen ? 'menu-toggle--open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          <a href="/products" onClick={() => setMenuOpen(false)}>Materials</a>
          <a href="/company-profile" onClick={() => setMenuOpen(false)}>Our company</a>
          <a href="/contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="button button--small button--dark nav-cta" href="/contact" onClick={() => setMenuOpen(false)}>
            Start an enquiry <ArrowIcon diagonal />
          </a>
        </nav>
      </div>
    </header>
  )
}

function SectionHeading({ eyebrow, title, copy, light = false, action }) {
  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      <div>
        <span className="eyebrow"><span className="eyebrow__mark" />{eyebrow}</span>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
      {action}
    </div>
  )
}

function ProductImage({ product, className = '', loading = 'lazy' }) {
  const src = product.image || product.fallbackImage || fallbackImage
  const fallback = product.fallbackImage || fallbackImage

  return (
    <img
      className={className}
      src={src}
      alt={product.name}
      loading={loading}
      onError={(event) => {
        event.currentTarget.onerror = null
        event.currentTarget.src = fallback
      }}
    />
  )
}

function ProductCard({ product, index = 0 }) {
  return (
    <Reveal className="product-card-wrap" delay={(index % 4) * 55}>
      <article className="product-card">
        <a className="product-card__visual" href={productLink(product)} aria-label={`View ${product.name}`}>
          <ProductImage product={product} />
          <span className="product-card__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="product-card__view"><ArrowIcon diagonal /></span>
        </a>
        <div className="product-card__body">
          <span className="product-card__category">{product.category}</span>
          <a className="product-card__name" href={productLink(product)}>{product.name}</a>
          <a className="product-card__inquiry" href={whatsappLink(`Hello Dinkar Alloys, I would like to enquire about ${product.name}.`)}>
            Enquire <ArrowIcon />
          </a>
        </div>
      </article>
    </Reveal>
  )
}

function CategoryCard({ category, index = 0 }) {
  const familyProducts = products.filter(
    (product) => product.categorySlug === slugify(category.name) || product.category === category.name,
  )
  const imageProduct = familyProducts[0] || products[(index * 7) % products.length]

  return (
    <Reveal className="category-card-wrap" delay={(index % 4) * 55}>
      <a className="category-card" href={categoryLink(category)}>
        <div className="category-card__image">
          <ProductImage product={imageProduct} />
          <span className="category-card__count">{familyProducts.length.toString().padStart(2, '0')} lines</span>
        </div>
        <div className="category-card__foot">
          <div>
            <span className="category-card__number">0{(index + 1).toString().slice(-1)}</span>
            <h3>{category.name}</h3>
          </div>
          <span className="category-card__arrow"><ArrowIcon diagonal /></span>
        </div>
      </a>
    </Reveal>
  )
}

function HomePage() {
  const featuredProducts = useMemo(() => {
    const preferred = [
      'monel-400-round-bars-9914781',
      'super-duplex-s32950-round-bar-9914862',
      'nickel-alloy-200-flanges-9914878',
      'inconel-fittings-9914902',
      'hastelloy-c22-circles-9914955',
      'cupro-nickel-70-30-sheets-9915666',
    ]
    return preferred.map((slug) => products.find((product) => product.slug === slug)).filter(Boolean)
  }, [])

  const featuredCategories = useMemo(() => {
    const preferred = [
      'bars-sections',
      'flanges',
      'fittings-components',
      'pipes-tubes',
      'sheets-plates-circles',
      'forgings',
      'fasteners',
      'wire-rope',
    ]
    const chosen = preferred.map((slug) => categories.find((category) => category.slug === slug)).filter(Boolean)
    return chosen.length >= 6 ? chosen : categories.slice(0, 8)
  }, [])

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <Reveal>
              <span className="eyebrow"><span className="eyebrow__mark" />Specialty metals · Mumbai, India</span>
              <h1>Specialty alloys<br /><em>to your spec.</em></h1>
              <p className="hero__lead">
                Stainless, nickel and specialty alloys for engineering, fabrication and industrial
                projects. Share the grade, form and dimensions—our Mumbai team will help you source
                the right material.
              </p>
              <div className="hero__actions">
                <a className="button button--copper" href="/products">
                  Explore materials <ArrowIcon diagonal />
                </a>
                <a className="text-link" href="/company-profile">
                  Get to know us <ArrowIcon />
                </a>
              </div>
            </Reveal>
            <div className="hero__credentials">
              <div><span className="credential-mark">01</span><span>Grade-specific<br />sourcing</span></div>
              <div><span className="credential-mark">02</span><span>Cut to your<br />requirements</span></div>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__grid" aria-hidden="true" />
            <div className="hero__image-frame">
              <ProductImage
                product={products.find((product) => product.slug === 'super-duplex-s32950-round-bar-9914862') || products[0]}
                className="hero__image"
                loading="eager"
              />
            </div>
            <div className="hero__vertical-label">SPECIALTY METALS / MUMBAI</div>
            <div className="hero__image-note">
              <span className="note-line" />
              <span>Industrial grades<br />&amp; forms</span>
            </div>
            <div className="hero__caption">
              <div>
                <span>Featured alloy</span>
                <strong>Super Duplex S32950</strong>
              </div>
              <a href={productLink(products.find((product) => product.slug === 'super-duplex-s32950-round-bar-9914862') || products[0])} aria-label="View Super Duplex S32950">
                <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </div>
        <div className="container hero__bottom">
          <span className="hero__scroll"><span />Materials · Grades · Forms</span>
          <span className="hero__since">DINKAR ALLOYS <span>/</span> EST. 2010</span>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-strip__inner">
          <div><strong>2010</strong><span>Year established</span></div>
          <div><strong>{products.length}<i>+</i></strong><span>Product listings</span></div>
          <div><strong>{categories.length}</strong><span>Product families</span></div>
          <div className="stats-strip__statement">Built around<br />your specification.</div>
        </div>
      </section>

      <section className="section section--categories">
        <div className="container">
          <SectionHeading
            eyebrow="Materials catalogue"
            title={<>The right grade.<br /><em>The right form.</em></>}
            copy="Browse specialty alloys and industrial metals by product family. Need a specific grade, size or finish? Talk to our team."
            action={<a className="text-link section-heading__link" href="/products">View all materials <ArrowIcon /></a>}
          />
          <div className="category-grid">
            {featuredCategories.slice(0, 8).map((category, index) => (
              <CategoryCard category={category} index={index} key={category.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="Dinkar Alloys product specialties">
        <div className="marquee__track" aria-hidden="true">
          {Array.from({ length: 4 }, (_, index) => (
            <span key={index}>Nickel alloys <b>/</b> Stainless steel <b>/</b> Industrial fittings <b>/</b> Supplied to specification <b>/</b></span>
          ))}
        </div>
      </section>

      <section className="section section--featured">
        <div className="container">
          <SectionHeading
            eyebrow="Selected stock forms"
            title={<>Materials for<br /><em>the job at hand.</em></>}
            copy="A selection of the grades and product forms we supply. Send us your required specification to discuss availability and sizing."
            action={<a className="text-link section-heading__link" href="/products">Browse the catalogue <ArrowIcon /></a>}
          />
          <div className="product-grid product-grid--featured">
            {featuredProducts.slice(0, 4).map((product, index) => (
              <ProductCard product={product} index={index} key={product.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="story-band">
        <div className="container story-band__inner">
          <Reveal className="story-band__visual">
            <img src="/assets/products/inconel-fittings-9914902.webp" alt="Inconel fittings supplied by Dinkar Alloys" loading="lazy" />
            <span className="story-band__seal"><strong>DA</strong><small>Since<br />2010</small></span>
          </Reveal>
          <Reveal className="story-band__copy" delay={100}>
            <span className="eyebrow eyebrow--light"><span className="eyebrow__mark" />The Dinkar approach</span>
            <h2>Reliable alloys.<br /><em>Clear answers.</em></h2>
            <p>
              Since 2010, Dinkar Alloys has helped customers source metals for demanding
              applications. We manufacture select products in-house and work with established
              suppliers to meet requirements across a wider range of grades, forms and sizes.
            </p>
            <a className="button button--outline-light" href="/company-profile">
              More about Dinkar <ArrowIcon diagonal />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section section--assurance">
        <div className="container assurance">
          <Reveal className="assurance__intro">
            <span className="eyebrow"><span className="eyebrow__mark" />How we work</span>
            <h2>Supply that fits<br /><em>your specification.</em></h2>
            <p>Every requirement is different. Our team works with your specifications, samples and drawings to help shape the right solution.</p>
            <a className="text-link" href="/contact">Talk through a requirement <ArrowIcon /></a>
          </Reveal>
          <div className="assurance__list">
            {[
              ['01', 'Quality-minded sourcing', 'Careful procurement and a clear focus on the material quality our customers expect.'],
              ['02', 'Made to your specification', 'Standard sizes alongside custom requests based on drawings, samples and project details.'],
              ['03', 'Industry-ready support', 'Material supply for engineering, automotive, construction and industrial component applications.'],
            ].map(([number, title, copy], index) => (
              <Reveal className="assurance-row" delay={index * 70} key={number}>
                <span className="assurance-row__number">{number}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
                <span className="assurance-row__arrow"><ArrowIcon diagonal /></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Callout />
    </>
  )
}

function Callout({ compact = false }) {
  return (
    <section className={`callout ${compact ? 'callout--compact' : ''}`}>
      <div className="container callout__inner">
        <div>
          <span className="eyebrow eyebrow--light"><span className="eyebrow__mark" />Grade · size · quantity</span>
          <h2>Need a specific grade?<br /><em>Send us the details.</em></h2>
        </div>
        <a className="button button--cream" href="/contact">
          Discuss specifications <ArrowIcon diagonal />
        </a>
      </div>
    </section>
  )
}

function ProductsPage({ initialCategory }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory?.name || 'All materials')
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(12)
  const availableCategories = categories.filter((category) =>
    products.some((product) => product.category === category.name),
  )

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All materials' || product.category === selectedCategory
      const matchesSearch = !searchTerm || `${product.name} ${product.category}`.toLowerCase().includes(searchTerm)
      return matchesCategory && matchesSearch
    })
  }, [query, selectedCategory])

  return (
    <>
      <PageIntro
        eyebrow={initialCategory ? 'Material family' : 'Product directory'}
        title={initialCategory ? initialCategory.name : <>Alloys by grade<br />&amp; form.</>}
        copy={initialCategory
          ? `Explore ${initialCategory.name.toLowerCase()} from the Dinkar Alloys catalogue. Share the grade, dimensions and quantity you need and our team will be glad to help.`
          : `Browse ${products.length} product listings across specialty alloys and industrial metals. Search by product name or filter by family.`}
        image="/assets/products/cupro-nickel-70-30-sheets-9915666.webp"
      />
      <section className="section catalog-section">
        <div className="container">
          <div className="catalog-tools">
            <label className="search-field">
              <span className="sr-only">Search materials</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="8.5" cy="8.5" r="5.75" /><path d="m13 13 4 4" /></svg>
              <input
                type="search"
                placeholder="Search a material or product"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setVisibleCount(12)
                }}
              />
            </label>
            <span className="catalog-tools__count">{filteredProducts.length} materials</span>
          </div>
          <div className="filter-list" aria-label="Filter by product family">
            <button
              className={selectedCategory === 'All materials' ? 'is-active' : ''}
              type="button"
              aria-pressed={selectedCategory === 'All materials'}
              onClick={() => {
                setSelectedCategory('All materials')
                setVisibleCount(12)
              }}
            >
              All materials <span>{products.length}</span>
            </button>
            {availableCategories.map((category) => {
              const count = products.filter((product) => product.category === category.name).length
              return (
                <button
                  className={selectedCategory === category.name ? 'is-active' : ''}
                  type="button"
                  aria-pressed={selectedCategory === category.name}
                  key={category.slug}
                  onClick={() => {
                    setSelectedCategory(category.name)
                    setVisibleCount(12)
                  }}
                >
                  {category.name} <span>{count}</span>
                </button>
              )
            })}
          </div>
          {filteredProducts.length ? (
            <>
              <div className="product-grid product-grid--catalog">
                {filteredProducts.slice(0, visibleCount).map((product, index) => (
                  <ProductCard product={product} index={index} key={product.slug} />
                ))}
              </div>
              {visibleCount < filteredProducts.length && (
                <div className="catalog-more">
                  <button className="button button--outline" type="button" onClick={() => setVisibleCount((count) => count + 12)}>
                    Show more materials <ArrowIcon />
                  </button>
                  <span>Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length}</span>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <span className="eyebrow"><span className="eyebrow__mark" />Nothing found</span>
              <h2>Can’t see what you need?</h2>
              <p>We may still be able to help. Send our team the material or grade you’re looking for.</p>
              <a className="button button--dark" href={whatsappLink(`Hello Dinkar Alloys, I am looking for ${query || selectedCategory}. Please let me know what is available.`)}>
                Ask our team <ArrowIcon diagonal />
              </a>
            </div>
          )}
        </div>
      </section>
      <Callout compact />
    </>
  )
}

function PageIntro({ eyebrow, title, copy, image }) {
  return (
    <section className="page-intro">
      <div className="container page-intro__inner">
        <Reveal className="page-intro__copy">
          <span className="eyebrow"><span className="eyebrow__mark" />{eyebrow}</span>
          <h1>{title}</h1>
          <p>{copy}</p>
        </Reveal>
        <div className="page-intro__visual">
          <img src={image} alt="" />
          <span className="page-intro__label">DINKAR ALLOYS / INDIA</span>
        </div>
      </div>
    </section>
  )
}

function ProductPage({ product }) {
  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const [selectedImage, setSelectedImage] = useState(gallery[0])
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 4)

  return (
    <>
      <div className="container breadcrumbs">
        <a href="/">Home</a><span>/</span><a href="/products">Materials</a><span>/</span><a href={`/products/category/${slugify(product.category)}`}>{product.category}</a><span>/</span><strong>{product.name}</strong>
      </div>
      <section className="product-detail">
        <div className="container product-detail__inner">
            <Reveal className="product-detail__media">
              <div className="product-detail__visual">
                <img
                  src={selectedImage}
                  alt={product.name}
                  loading="eager"
                  onError={(event) => {
                    event.currentTarget.onerror = null
                    event.currentTarget.src = product.fallbackImage || fallbackImage
                  }}
                />
                <span className="product-detail__visual-label">DINKAR ALLOYS · {product.category.toUpperCase()}</span>
              </div>
              {gallery.length > 1 && (
                <div className="product-gallery" aria-label="Product images">
                  {gallery.map((image, index) => (
                    <button
                      className={selectedImage === image ? 'is-active' : ''}
                      type="button"
                      aria-label={`Show product image ${index + 1}`}
                      aria-pressed={selectedImage === image}
                      key={image}
                      onClick={() => setSelectedImage(image)}
                    >
                      <img src={image} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
          </Reveal>
          <Reveal className="product-detail__content" delay={100}>
            <span className="eyebrow"><span className="eyebrow__mark" />{product.category}</span>
            <h1>{product.name}</h1>
            <p className="product-detail__lead">
              Looking for {product.name.toLowerCase()} for your next project? Share your grade,
              dimensions and quantity with our team to discuss availability and specifications.
            </p>
            <div className="product-detail__facts">
              <div><span>Product family</span><strong>{product.category}</strong></div>
              <div><span>Based in</span><strong>Mumbai, India</strong></div>
              <div><span>Established</span><strong>2010</strong></div>
            </div>
            <a className="button button--copper" href={whatsappLink(`Hello Dinkar Alloys, I would like to enquire about ${product.name}. My required grade/dimensions/quantity are:`)}>
              Enquire about this material <ArrowIcon diagonal />
            </a>
            <p className="product-detail__note">For exact specifications and current availability, please contact our team.</p>
          </Reveal>
        </div>
      </section>
      {relatedProducts.length > 0 && (
        <section className="section section--related">
          <div className="container">
            <SectionHeading
              eyebrow="In the same family"
              title={<>Related <em>materials.</em></>}
              action={<a className="text-link section-heading__link" href={`/products/category/${slugify(product.category)}`}>View this family <ArrowIcon /></a>}
            />
            <div className="product-grid product-grid--featured">
              {relatedProducts.map((item, index) => <ProductCard key={item.slug} product={item} index={index} />)}
            </div>
          </div>
        </section>
      )}
      <Callout compact />
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="A little about us"
        title={<>Experience that<br /><em>moves with you.</em></>}
        copy="Dinkar Alloys began operations in 2010 with a simple focus: help customers find dependable metals and alloys for the work ahead."
        image="/assets/products/alloy-steel-f1-flanges-9914885.webp"
      />
      <section className="section about-story">
        <div className="container about-story__grid">
          <Reveal className="about-story__lead">
            <span className="eyebrow"><span className="eyebrow__mark" />Our story</span>
            <h2>Built on trust.<br /><em>Grounded in materials.</em></h2>
          </Reveal>
          <Reveal className="about-story__copy" delay={100}>
            <p>
              From high nickel alloys and stainless steel to industrial fittings, Dinkar Alloys
              serves customers across a broad range of material needs. Some products are
              manufactured at our own setup; others are sourced from established market
              suppliers, including Jindal.
            </p>
            <p>
              We work with standard sizes as well as custom requests. Share a drawing, sample
              or project detail, and our team will help you explore the right options.
            </p>
            <a className="text-link" href="/products">Explore our materials <ArrowIcon /></a>
          </Reveal>
        </div>
      </section>
      <section className="about-image-band">
        <img src="/assets/products/hastelloy-c22-circles-9914955.webp" alt="Specialty metal products supplied by Dinkar Alloys" loading="lazy" />
        <div className="about-image-band__caption"><span>01 / 03</span><strong>Made for the industries that keep things moving.</strong></div>
      </section>
      <section className="section about-values">
        <div className="container">
          <SectionHeading
            eyebrow="What we believe"
            title={<>A good supply partner<br /><em>makes work simpler.</em></>}
          />
          <div className="values-grid">
            {[
              ['01', 'Quality comes first', 'We keep quality assurance at the centre of how we source and supply products.'],
              ['02', 'Listen before we supply', 'Specifications, samples and project context help us understand what a customer needs.'],
              ['03', 'Stay close to the work', 'Our customers work across engineering, automotive, construction and industrial manufacturing.'],
            ].map(([number, title, copy], index) => (
              <Reveal className="value-card" delay={index * 80} key={number}>
                <span>{number}</span><h3>{title}</h3><p>{copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Callout compact />
    </>
  )
}

function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', requirement: '' })
  const updateForm = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = `Hello Dinkar Alloys, my name is ${form.name}. My phone number is ${form.phone}. I would like to enquire about: ${form.requirement}`
    window.location.href = whatsappLink(message)
  }

  return (
    <>
      <PageIntro
        eyebrow="Let’s talk materials"
        title={<>A real person.<br /><em>A helpful answer.</em></>}
        copy="Tell us what you’re working on. We’ll help you take the next step."
        image="/assets/products/monel-400-round-bars-9914781.webp"
      />
      <section className="section contact-section">
        <div className="container contact-grid">
          <Reveal className="contact-details">
            <span className="eyebrow"><span className="eyebrow__mark" />Reach our team</span>
            <h2>Let’s start<br /><em>a conversation.</em></h2>
            <p>For material availability, custom requirements or a quick question, reach out to Dinkar Alloys in Mumbai.</p>
            <div className="contact-detail">
              <span className="contact-detail__icon">↗</span>
              <div><small>Visit us</small><strong>28/30, Shop Nos. 03, 3rd Khetwadi,<br />Back Road, Mumbai – 400004,<br />Maharashtra, India</strong></div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail__icon">✳</span>
              <div><small>Call our team</small>{[
                ['+91 98208 74881', '+919820874881'],
                ['+91 99872 02803', '+919987202803'],
                ['+91 99202 77418', '+919920277418'],
                ['+91 98211 29627', '+919821129627'],
              ].map(([label, number]) => <a className="contact-phone" href={`tel:${number}`} key={number}>{label}</a>)}</div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail__icon">DA</span>
              <div><small>Business details</small><strong>Mr. Nirmal · Proprietorship<br />GSTIN: 27AHEPJ5004C1ZY</strong></div>
            </div>
            <a className="map-link" href="https://maps.google.com/?q=28%2F30+3rd+Khetwadi+Mumbai+400004" target="_blank" rel="noreferrer">
              Open in maps <ArrowIcon diagonal />
            </a>
          </Reveal>
          <Reveal className="contact-form-panel" delay={100}>
            <span className="eyebrow"><span className="eyebrow__mark" />Send an enquiry</span>
            <h3>What can we help you find?</h3>
            <p>Share a few details and we’ll pass your message straight to our team on WhatsApp.</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                <span>Your name</span>
                <input name="name" autoComplete="name" value={form.name} onChange={updateForm} placeholder="Name" required />
              </label>
              <label>
                <span>Phone number</span>
                <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={updateForm} placeholder="+91" required />
              </label>
              <label>
                <span>What are you looking for?</span>
                <textarea name="requirement" rows="4" value={form.requirement} onChange={updateForm} placeholder="Material, grade, dimensions or project details" required />
              </label>
              <button className="button button--dark contact-form__submit" type="submit">
                Continue to WhatsApp <ArrowIcon diagonal />
              </button>
              <small className="contact-form__note">Your message opens in WhatsApp. No third-party form service is used.</small>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Wordmark inverse />
          <p>Specialty metals and industrial products, supplied with care from Mumbai, India.</p>
          <a className="footer-phone" href={`tel:${primaryPhone}`}>+91 98208 74881 <ArrowIcon diagonal /></a>
        </div>
        <div className="footer-links">
          <div><span>Explore</span><a href="/products">Materials</a><a href="/company-profile">Our company</a><a href="/contact">Contact</a></div>
          <div><span>Popular families</span>{categories.slice(0, 4).map((category) => <a key={category.slug} href={categoryLink(category)}>{category.name}</a>)}</div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© Dinkar Alloys. All rights reserved.</span>
        <span>GSTIN 27AHEPJ5004C1ZY</span>
        <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          Back to top <span>↑</span>
        </a>
      </div>
    </footer>
  )
}

function routeForLocation(pathname) {
  if (pathname === '/products' || pathname === '/products/' || pathname === '/products.html') {
    return { type: 'products' }
  }
  if (pathname === '/company-profile' || pathname === '/company-profile.html' || pathname === '/about') {
    return { type: 'about' }
  }
  if (pathname === '/contact' || pathname === '/contact-us.html') {
    return { type: 'contact' }
  }

  const sourceCategory = sourceCategories.find((item) => item.page === pathname)
  if (sourceCategory) {
    const sourceFamilyMap = {
      'round-bar': 'bars-sections',
      'industrial-flanges': 'flanges',
      'forged-fittings': 'fittings-components',
      'industrial-circles': 'sheets-plates-circles',
      'buttweld-fittings': 'fittings-components',
      'metal-fasteners': 'fasteners',
      'inconel-fasteners': 'fasteners',
      'flats-bar': 'bars-sections',
      'incoloy-flat-bars': 'bars-sections',
      'duplex-steel-flat-bars': 'bars-sections',
      'stainless-steel-pipes-tubes': 'pipes-tubes',
      'hastelloy-pipes-tubes': 'pipes-tubes',
      'steel-angles': 'bars-sections',
      'forging-products': 'forgings',
      'sheets-plates': 'sheets-plates-circles',
      'monel-angles': 'bars-sections',
      'copper-angles': 'bars-sections',
      'copper-fittings-': 'fittings-components',
      '-perforated-sheet': 'sheets-plates-circles',
      'ss-wire-rope': 'wire-rope',
      'tungsten-product-': 'specialty-products',
      'wire-rope': 'wire-rope',
    }
    const family = categories.find((item) => item.slug === sourceFamilyMap[sourceCategory.slug])
    if (family) return { type: 'products', category: family }
  }

  const category = categories.find(
    (item) => item.page === pathname || pathname === `/products/category/${item.slug}`,
  )
  if (category) return { type: 'products', category }

  const product = products.find(
    (item) => item.page === pathname || pathname === productLink(item) || pathname === `${productLink(item)}.html`,
  )
  if (product) return { type: 'product', product }

  return { type: 'home' }
}

function App() {
  const route = routeForLocation(window.location.pathname)

  return (
    <div id="top" className="site-shell">
      <Header />
      <main>
        {route.type === 'products' && <ProductsPage initialCategory={route.category} />}
        {route.type === 'about' && <AboutPage />}
        {route.type === 'contact' && <ContactPage />}
        {route.type === 'product' && <ProductPage product={route.product} />}
        {route.type === 'home' && <HomePage />}
      </main>
      <Footer />
      <a className="mobile-enquiry" href="/contact">Enquire <ArrowIcon diagonal /></a>
    </div>
  )
}

export default App
