import React, { useEffect, useRef, useState } from "react";
import LocationsMapSection from "./components/LocationsMapSection.jsx";
import ProductDeckShowcase from "./components/ProductDeckShowcase.jsx";
import FirecrackerCanvas from "./components/FirecrackerCanvas.jsx";
import silentValleyLogoUrl from "./assets/silent-valley-logo.png";
import candyValleyLogoUrl from "./assets/candy-valley-logo.png";
import philippinesFoodUrl from "./assets/philippines-food.jpg";
import heroGlobeBgUrl from "./assets/hero-globe-bg.jpg";
import silentValleyTruckUrl from "./assets/silent-valley-truck.png";
import logisticsUrl from "./assets/logisticts.png";
import {
  ABOUT_PILLARS,
  CANDY_VALLEY_BRAND,
  COMPANY,
  FILIPINO_PRODUCT_LINES,
  FOUNDER_DATA,
  PRODUCT_CATEGORIES,
  SCALE_METRICS,
  SERVICE_SEGMENTS,
  VISION_2030,
} from "./data/companyData.js";

function FreeImageSlot({ label, hint, variant = "landscape" }) {
  return (
    <div
      className={`free-image-slot ${variant}`}
      role="img"
      aria-label={`${label} — free image space`}
    >
      <div className="free-slot-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="M21 15l-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18" />
        </svg>
      </div>
      <span className="free-slot-pill">IMAGE SPACE READY</span>
      <strong className="free-slot-label">{label}</strong>
      {hint && <span className="free-slot-hint">{hint}</span>}
    </div>
  );
}

export default function App() {
  const aboutRef = useRef(null);
  const founderRef = useRef(null);
  const productsRef = useRef(null);
  const candyValleyRef = useRef(null);
  const servicesRef = useRef(null);
  const visionRef = useRef(null);
  const locationsRef = useRef(null);
  const contactRef = useRef(null);
  const nameInputRef = useRef(null);

  const [enquiryForm, setEnquiryForm] = useState({
    enquiryType: "Wholesale Business Enquiry",
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const raf = requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "auto", block: "start" });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const scrollToRef = (ref) => {
    if (!ref?.current) return;
    ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleEnquire = ({
    product,
    segment,
    enquiryType = "Wholesale Business Enquiry",
  } = {}) => {
    setEnquirySubmitted(false);
    setEnquiryForm((prev) => ({
      ...prev,
      enquiryType,
      message: product
        ? `Hello Silent Valley International, I would like wholesale pricing and availability details for ${product}.`
        : segment
          ? `Hello Silent Valley International, we are interested in your ${segment} distribution services.`
          : prev.message,
    }));
    scrollToRef(contactRef);
    setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 550);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setEnquirySubmitted(false);
    setEnquiryForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildWhatsAppHref = (customText) => {
    const digits = COMPANY.contact.whatsappNumber;
    const text =
      customText ||
      [
        `Hello ${COMPANY.name},`,
        `Enquiry Type: ${enquiryForm.enquiryType}`,
        enquiryForm.name ? `Name: ${enquiryForm.name}` : null,
        enquiryForm.company ? `Company: ${enquiryForm.company}` : null,
        enquiryForm.email ? `Email: ${enquiryForm.email}` : null,
        enquiryForm.phone ? `Phone: ${enquiryForm.phone}` : null,
        `Message: ${enquiryForm.message || "I would like wholesale pricing and availability details."}`,
      ]
        .filter(Boolean)
        .join("\n");
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    setEnquirySubmitted(true);
    window.open(buildWhatsAppHref(), "_blank", "noopener,noreferrer");
  };

  const primaryCategory = PRODUCT_CATEGORIES.find((cat) => cat.isPrimary);
  const secondaryCategories = PRODUCT_CATEGORIES.filter((cat) => !cat.isPrimary);

  return (
    <div className="page-shell">
      <FirecrackerCanvas listenClicks />
      {/* ============================================================
          SECTION 1: HOMEPAGE HERO
      ============================================================ */}
      <main className="hero-section" aria-label="Silent Valley International Hero">
        <div
          className="hero-bg-media"
          style={{ backgroundImage: `url(${heroGlobeBgUrl})` }}
          aria-hidden="true"
        />
        <div className="hero-bg-overlay" aria-hidden="true" />

        <header className="hero-nav">
          <button
            type="button"
            className="brand-logo-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Silent Valley International home"
          >
            <img
              src={silentValleyLogoUrl}
              alt="Silent Valley International"
              className="brand-logo-img"
              draggable={false}
            />
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            <button type="button" className="nav-link" onClick={() => scrollToRef(aboutRef)}>
              About Us
            </button>
            <button type="button" className="nav-link" onClick={() => scrollToRef(founderRef)}>
              Our Founder
            </button>
            <button type="button" className="nav-link" onClick={() => scrollToRef(productsRef)}>
              Products
            </button>
            <button type="button" className="nav-link" onClick={() => scrollToRef(candyValleyRef)}>
              Candy Valley
            </button>
            <button type="button" className="nav-link" onClick={() => scrollToRef(visionRef)}>
              Vision 2030
            </button>
            <button type="button" className="nav-link" onClick={() => scrollToRef(locationsRef)}>
              Locations
            </button>
            <button type="button" className="nav-link" onClick={() => scrollToRef(contactRef)}>
              Contact
            </button>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => handleEnquire({ product: "Distribution & Catalog" })}
            >
              Enquire Now
            </button>
          </div>
        </header>

        <div className="hero-container">
          <div className="hero-copy-col">
            <span className="hero-eyebrow">
              SILENT VALLEY INTERNATIONAL • EST. {COMPANY.founded}
            </span>
            <h1 className="hero-title">{COMPANY.headline}</h1>
            <p className="hero-subtitle">
              <strong>{COMPANY.experience}</strong> — {COMPANY.mainBusiness}
            </p>

            <div className="hero-highlights">
              <span>Est. {COMPANY.founded}</span>
              <span>15+ Years in KSA</span>
              <span>5 GCC Hubs</span>
              <span>600+ Team</span>
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary hero-cta"
                onClick={() => handleEnquire({ product: "Wholesale Distribution & Catalog" })}
              >
                Wholesale Enquiry
              </button>
              <button
                type="button"
                className="btn-ghost hero-cta-secondary"
                onClick={() => scrollToRef(productsRef)}
              >
                Explore Products ↓
              </button>
            </div>

            <div className="hero-featured-pair" aria-label="Core business highlights">
              <button
                type="button"
                className="hero-line-card"
                onClick={() => scrollToRef(productsRef)}
              >
                <img
                  src={philippinesFoodUrl}
                  alt="Filipino Food Products"
                  className="hero-line-thumb is-card"
                  draggable={false}
                />
                <div className="hero-line-text">
                  <span className="hero-line-kicker">PRIMARY CATEGORY</span>
                  <strong>Filipino Food Products</strong>
                  <span>Authentic Pinoy staples &amp; groceries</span>
                </div>
              </button>

              <button
                type="button"
                className="hero-line-card"
                onClick={() => scrollToRef(candyValleyRef)}
              >
                <img
                  src={candyValleyLogoUrl}
                  alt="Candy Valley House Brand"
                  className="hero-line-thumb"
                  draggable={false}
                />
                <div className="hero-line-text">
                  <span className="hero-line-kicker">HOUSE BRAND</span>
                  <strong>Candy Valley®</strong>
                  <span>Chocolates, candies &amp; confectionery</span>
                </div>
              </button>
            </div>
          </div>

          <div className="hero-visual-col">
            <div className="hero-truck-blend">
              <img
                src={silentValleyTruckUrl}
                alt="Silent Valley International wholesale distribution truck"
                className="hero-truck-img"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </main>

      {/* ============================================================
          SECTION 2: DEDICATED ABOUT US SECTION
      ============================================================ */}
      <section ref={aboutRef} id="about" className="company-section" aria-label="About Us">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-eyebrow">
              ABOUT SILENT VALLEY INTERNATIONAL • EST. {COMPANY.founded}
            </span>
            <h2 className="section-title">
              15+ Years of Trusted Food Import &amp; GCC Distribution
            </h2>
            <p className="section-lead">{COMPANY.summary}</p>
          </div>

          <div className="about-pillars-grid">
            {ABOUT_PILLARS.map((pillar) => (
              <article key={pillar.title} className="about-pillar-card">
                <span className="pillar-kicker">{pillar.kicker}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>

          <div className="origin-strip" aria-label="Sourcing regions">
            <span className="origin-prefix">International Sourcing Origins:</span>
            {COMPANY.origins.map((country) => (
              <span key={country} className="origin-pill">
                {country}
              </span>
            ))}
          </div>

          <div className="metrics-grid">
            {SCALE_METRICS.map((metric) => (
              <div key={metric.label} className="metric-card">
                <span className="metric-value">{metric.value}</span>
                <span className="metric-label">{metric.label}</span>
                <span className="metric-detail">{metric.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: PRODUCTS (5 CATEGORIES — FILIPINO FOOD PRIORITY)
      ============================================================ */}
      <section
        ref={productsRef}
        id="products"
        className="company-section"
        aria-label="Product Categories"
      >
        <div className="section-inner">
          <div className="section-header">
            <span className="section-eyebrow">OUR PRODUCTS • 5 CORE CATEGORIES</span>
            <h2 className="section-title">
              Filipino Foods, Chocolates, Candies &amp; Confectionery
            </h2>
            <p className="section-lead">
              Explore our five core import and distribution lines—led by our primary Filipino Food
              Products category alongside chocolates, Chinese candies, snacks, and Candy Valley®.
            </p>
          </div>

          {/* Priority #1 Category: Filipino Food Products */}
          {primaryCategory && (
            <article className="product-spotlight-card">
              <div className="spotlight-media-col">
                {primaryCategory.image ? (
                  <img
                    src={primaryCategory.image}
                    alt={primaryCategory.name}
                    className="spotlight-img"
                    loading="lazy"
                  />
                ) : (
                  <FreeImageSlot
                    label={primaryCategory.imageSlotLabel}
                    hint={primaryCategory.imageSlotHint}
                    variant="landscape"
                  />
                )}
              </div>

              <div className="spotlight-copy-col">
                <div className="spotlight-top-meta">
                  <span className="spotlight-priority-badge">
                    {primaryCategory.number} • {primaryCategory.badge}
                  </span>
                  <span className="spotlight-origin">{primaryCategory.origin}</span>
                </div>

                <h3 className="spotlight-title">{primaryCategory.name}</h3>
                <p className="spotlight-desc">{primaryCategory.description}</p>

                {primaryCategory.highlights && (
                  <div className="spotlight-tags">
                    {primaryCategory.highlights.map((tag) => (
                      <span key={tag} className="spotlight-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="spotlight-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => handleEnquire({ product: primaryCategory.name })}
                  >
                    Enquire for Filipino Foods →
                  </button>
                  <span className="spotlight-pack-note">{primaryCategory.packSize}</span>
                </div>
              </div>
            </article>
          )}

          {/* Compact Stacked Side-Scroll Showcase for the 9 Filipino Brand Lines */}
          <ProductDeckShowcase items={FILIPINO_PRODUCT_LINES} onEnquire={handleEnquire} />

          {/* Remaining 4 Categories */}
          <div className="categories-grid">
            {secondaryCategories.map((item) => (
              <article key={item.id} className="product-card category-card">
                <div className="product-card-media">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="product-card-img"
                      loading="lazy"
                    />
                  ) : (
                    <FreeImageSlot
                      label={item.imageSlotLabel}
                      hint={item.imageSlotHint}
                      variant="card"
                    />
                  )}
                </div>

                <div className="product-card-top">
                  <span className="product-badge">{item.badge}</span>
                </div>

                <h3 className="product-name">{item.name}</h3>
                <p className="product-origin">
                  {item.origin} • {item.packSize}
                </p>
                <p className="product-desc">{item.description}</p>

                <div className="product-card-foot">
                  <button
                    type="button"
                    className="btn-primary small"
                    onClick={() => handleEnquire({ product: item.name })}
                  >
                    Enquire Now
                  </button>
                  {item.id === "candy-valley-products" && (
                    <button
                      type="button"
                      className="btn-ghost small-ghost"
                      onClick={() => scrollToRef(candyValleyRef)}
                    >
                      Explore Candy Valley ↓
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: DEDICATED CANDY VALLEY HOUSE BRAND SECTION
      ============================================================ */}
      <section
        ref={candyValleyRef}
        id="candy-valley"
        className="candy-valley-section"
        aria-label="Candy Valley House Brand"
      >
        <div className="candy-valley-glow" aria-hidden="true" />
        <div className="section-inner">
          <div className="cv-header-card">
            <div className="cv-brand-badge-col">
              <div className="cv-logo-pedestal">
                <img
                  src={candyValleyLogoUrl}
                  alt="Candy Valley House Brand Logo"
                  className="cv-logo-img"
                  draggable={false}
                />
              </div>
            </div>

            <div className="cv-brand-copy-col">
              <span className="cv-eyebrow">{CANDY_VALLEY_BRAND.eyebrow}</span>
              <h2 className="cv-title">{CANDY_VALLEY_BRAND.name}</h2>
              <p className="cv-house-tagline">{CANDY_VALLEY_BRAND.tagline}</p>
              <p className="cv-desc">{CANDY_VALLEY_BRAND.description}</p>

              <div className="cv-highlights">
                {CANDY_VALLEY_BRAND.highlights.map((item) => (
                  <span key={item} className="cv-pill">
                    {item}
                  </span>
                ))}
              </div>

              <div className="cv-actions">
                <button
                  type="button"
                  className="btn-primary cv-cta"
                  onClick={() =>
                    handleEnquire({
                      product: "Candy Valley® House Brand Range",
                      enquiryType: "Candy Valley® Brand Enquiry",
                    })
                  }
                >
                  Enquire for Candy Valley®
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => scrollToRef(contactRef)}
                >
                  Request Wholesale Catalog ↓
                </button>
              </div>
            </div>
          </div>

          <div className="cv-gallery-head">
            <h3>Candy Valley® Product Gallery</h3>
            <span>Confectionery line backed by Silent Valley International distribution</span>
          </div>

          <div className="cv-gallery-grid">
            {CANDY_VALLEY_BRAND.gallery.map((item) => (
              <article key={item.id} className="cv-gallery-card">
                <div className="cv-gallery-media">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="cv-gallery-img"
                      loading="lazy"
                    />
                  ) : (
                    <FreeImageSlot
                      label={item.title}
                      hint={item.slotHint}
                      variant="card"
                    />
                  )}
                </div>
                <div className="cv-gallery-body">
                  <h4>{item.title}</h4>
                  <p>{item.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: DISTRIBUTION SEGMENTS
      ============================================================ */}
      <section
        ref={servicesRef}
        id="services"
        className="company-section"
        aria-label="Distribution Services"
      >
        <div className="section-inner">
          <div className="section-header">
            <span className="section-eyebrow">WHOLESALE &amp; DISTRIBUTION CHANNELS</span>
            <h2 className="section-title">Supplying Every Tier of the Market</h2>
            <p className="section-lead">
              Built around quality food products with faster delivery across three dedicated supply
              channels.
            </p>
          </div>

          <div className="services-grid">
            {SERVICE_SEGMENTS.map((seg) => (
              <article key={seg.id} className="service-card">
                <div className="service-top">
                  <span className="service-num">{seg.number}</span>
                  <h3>{seg.title}</h3>
                </div>
                <p className="service-desc">{seg.description}</p>
                <ul className="service-list">
                  {seg.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn-ghost service-btn"
                  onClick={() => handleEnquire({ segment: seg.title })}
                >
                  Enquire for {seg.title} →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: DEDICATED OUR VISION 2030 SECTION
      ============================================================ */}
      <section
        ref={visionRef}
        id="vision-2030"
        className="company-section alt-bg vision-section"
        aria-label="Our Vision 2030"
      >
        <div className="section-inner">
          <div className="vision-layout">
            <div className="vision-copy-col">
              <span className="section-eyebrow">{VISION_2030.eyebrow}</span>
              <h2 className="section-title">{VISION_2030.title}</h2>
              <p className="section-lead">{VISION_2030.lead}</p>

              <div className="vision-goals-list">
                {VISION_2030.goals.map((goal) => (
                  <article key={goal.number} className="vision-goal-item">
                    <span className="vision-goal-num">{goal.number}</span>
                    <div>
                      <h3>{goal.title}</h3>
                      <p>{goal.description}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="vision-gcc-grid" aria-label="GCC 2030 Market Coverage">
                {VISION_2030.gccMarkets.map((market) => (
                  <div key={market.name} className="vision-gcc-card">
                    <strong>{market.name}</strong>
                    <span>{market.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="vision-visual-col">
              <div className="vision-logistics-panel">
                <div className="vision-truck-stage">
                  <img
                    src={silentValleyTruckUrl}
                    alt="Silent Valley International GCC Distribution Fleet"
                    className="vision-truck-img"
                    loading="lazy"
                  />
                </div>
                <div className="vision-logistics-meta">
                  <span className="vision-meta-badge">GCC LOGISTICS FLEET</span>
                  <strong>Seamless Cross-Border Supply Network</strong>
                  <p>
                    Backed by 128,600 sq. ft. storage facilities and temperature-controlled
                    distribution across Saudi Arabia, Qatar, Oman &amp; UAE.
                  </p>
                  <button
                    type="button"
                    className="btn-primary small"
                    onClick={() => scrollToRef(locationsRef)}
                  >
                    View Interactive GCC Map ↓
                  </button>
                </div>
              </div>

              <div className=""
                style={{
                  borderRadius:"10px",
                  overflow:"hidden"
                }}
              >
                <img
                    src={logisticsUrl}
                    alt="Logistics / Warehouse Visual"
                    className=" "
                    style={{
                      width:"100%",
                      height:"100%",
                      objectFit:"cover"
                    }}
                />
                {/* <FreeImageSlot
                  label="Logistics / Warehouse Visual"
                  hint="Optional free image space — add fleet or warehouse photo later"
                  variant="landscape"
                /> */}
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* ============================================================
          SECTION 3: DEDICATED OUR FOUNDER SECTION
      ============================================================ */}
      <section
        ref={founderRef}
        id="founder"
        className="company-section alt-bg founder-section"
        aria-label="Our Founder"
      >
        <div className="section-inner">
          <div className="founder-layout">
            <div className="founder-photo-col">
              <div className="founder-frame">
                {FOUNDER_DATA.image ? (
                  <img
                    src={FOUNDER_DATA.image}
                    alt={`${FOUNDER_DATA.name} — ${FOUNDER_DATA.designation}`}
                    className="founder-photo-img"
                  />
                ) : (
                  <FreeImageSlot
                    label={FOUNDER_DATA.imageSlotLabel}
                    hint={FOUNDER_DATA.imageSlotHint}
                    variant="portrait"
                  />
                )}
              </div>
            </div>

            <div className="founder-copy-col">
              <span className="section-eyebrow">{FOUNDER_DATA.eyebrow}</span>
              <h2 className="section-title">{FOUNDER_DATA.name}</h2>
              <p className="founder-designation">{FOUNDER_DATA.designation}</p>

              <blockquote className="founder-quote">“{FOUNDER_DATA.quote}”</blockquote>
              <p className="founder-message">{FOUNDER_DATA.message}</p>

              <div className="founder-milestones">
                {FOUNDER_DATA.milestones.map((item) => (
                  <span key={item} className="founder-milestone-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 8: INTERACTIVE MULTI-COUNTRY GCC MAP
      ============================================================ */}
      <LocationsMapSection sectionRef={locationsRef} />

      {/* ============================================================
          SECTION 9: PROFESSIONAL CONTACT US PAGE & FOOTER
      ============================================================ */}
      <section
        ref={contactRef}
        id="contact"
        className="company-section alt-bg contact-section"
        aria-label="Contact Silent Valley International"
      >
        <div className="section-inner">
          <div className="contact-layout">
            <div className="contact-info-col">
              <span className="section-eyebrow">CONTACT US</span>
              <h2 className="section-title">Partner With {COMPANY.name}</h2>
              <p className="section-lead">
                Reach our team for wholesale business enquiries, supplier and brand partnerships,
                or branch support across Saudi Arabia and the GCC.
              </p>

              <div className="contact-cards">
                <a className="contact-item link" href={`mailto:${COMPANY.contact.email}`}>
                  <span className="contact-kicker">OFFICIAL EMAIL</span>
                  <strong>{COMPANY.contact.email}</strong>
                </a>

                <div className="contact-item">
                  <span className="contact-kicker">BUSINESS PHONE NUMBERS</span>
                  <div className="contact-phones-list">
                    {COMPANY.contact.phones.map((item) => (
                      <a
                        key={item.label}
                        href={`tel:${item.number.replace(/\s+/g, "")}`}
                        className="contact-phone-row"
                      >
                        <span>{item.label}</span>
                        <strong>{item.number}</strong>
                      </a>
                    ))}
                  </div>
                </div>

                <a
                  className="contact-item link whatsapp-card"
                  href={buildWhatsAppHref(
                    `Hello ${COMPANY.name}, I would like to discuss wholesale or partnership opportunities.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-kicker">WHATSAPP BUSINESS DESK</span>
                  <strong>Chat Directly on WhatsApp ({COMPANY.contact.phone}) ↗</strong>
                </a>
              </div>
            </div>

            <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
              <h3>Wholesale &amp; Supplier Partnership Enquiry</h3>
              <p className="enquiry-form-sub">
                Select your enquiry type below and send your details directly to our GCC desk.
              </p>

              <label className="form-full">
                <span>Enquiry Type *</span>
                <select
                  name="enquiryType"
                  value={enquiryForm.enquiryType}
                  onChange={handleFormChange}
                >
                  <option value="Wholesale Business Enquiry">Wholesale Business Enquiry</option>
                  <option value="Supplier & Partnership Enquiry">
                    Supplier &amp; Partnership Enquiry
                  </option>
                  <option value="Retail & Supermarket Supply">Retail &amp; Supermarket Supply</option>
                  <option value="Food Service Enquiry">Food Service Enquiry</option>
                  <option value="Candy Valley® Brand Enquiry">Candy Valley® Brand Enquiry</option>
                </select>
              </label>

              <div className="form-row">
                <label>
                  <span>Full Name *</span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    value={enquiryForm.name}
                    onChange={handleFormChange}
                  />
                </label>
                <label>
                  <span>Company / Store Name</span>
                  <input
                    type="text"
                    name="company"
                    placeholder="Business or store name"
                    value={enquiryForm.company}
                    onChange={handleFormChange}
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  <span>Email Address *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    value={enquiryForm.email}
                    onChange={handleFormChange}
                  />
                </label>
                <label>
                  <span>Phone / WhatsApp Number</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+966 ..."
                    value={enquiryForm.phone}
                    onChange={handleFormChange}
                  />
                </label>
              </div>

              <label className="form-full">
                <span>Message *</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us about the products, quantities, or partnership proposal..."
                  value={enquiryForm.message}
                  onChange={handleFormChange}
                />
              </label>

              <div className="form-actions">
                <button type="submit" className="btn-primary btn-whatsapp">
                  Send WhatsApp Message ↗
                </button>
              </div>

              {enquirySubmitted && (
                <div className="form-feedback" role="status">
                  Opening WhatsApp for <strong>{COMPANY.contact.phone}</strong>.{" "}
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open WhatsApp directly ↗
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>{COMPANY.name}</strong>
            <span>
              {COMPANY.contact.location} • Established {COMPANY.founded} • {COMPANY.experience} •
              600+ Employees • 128,600 sq. ft. Facilities
            </span>
          </div>

          <div className="footer-links">
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              Back to Top ↑
            </button>
            <a href={`mailto:${COMPANY.contact.email}`}>{COMPANY.contact.email}</a>
            <a href={`tel:${COMPANY.contact.phone.replace(/\s+/g, "")}`}>
              {COMPANY.contact.phone}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
