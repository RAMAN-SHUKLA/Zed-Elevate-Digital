import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAOS from '../hooks/useAOS';
import SEO from '../components/SEO';
import RotatingTagline from '../components/RotatingTagline';

export default function HomePage() {
  useAOS();
  const [activeStep, setActiveStep] = useState(0);
  const [highlightedService, setHighlightedService] = useState(null);

  const processSteps = [
    {
      num: '01',
      title: 'Free Audit & Discovery',
      desc: 'We dig deep into your current digital presence, your competitors, and your market opportunity. No charge, no obligation — just honest insights.',
      deliverable: 'Deliverable: 15-point SEO, ad account & website conversion audit within 48 hours.'
    },
    {
      num: '02',
      title: 'Custom Strategy Build',
      desc: 'Using your audit findings, we craft a bespoke digital strategy with clear goals, timelines, budgets, and expected outcomes. No templates.',
      deliverable: 'Deliverable: 90-day channel roadmap, keyword targets & projected ROI model.'
    },
    {
      num: '03',
      title: 'Execution & Optimisation',
      desc: 'Our specialists execute across every channel, monitoring performance daily and making data-driven refinements to maximise your results.',
      deliverable: 'Deliverable: Live campaigns, weekly creative/ad optimizations & A/B landing page tests.'
    },
    {
      num: '04',
      title: 'Report, Review & Scale',
      desc: 'Monthly deep-dive reports, transparent ROI tracking, and quarterly strategy reviews to ensure we\'re always accelerating your growth.',
      deliverable: 'Deliverable: Live ROI dashboard, monthly strategy call & winning-channel scaling.'
    },
  ];

  const handleTriageClick = (serviceNum) => {
    setHighlightedService(serviceNum);
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SEO 
        title="Home" 
        description="Zed Elevate Digital is the best digital marketing agency in Kanpur. We help businesses scale with SEO, social media, and ROI-driven marketing strategies."
        keywords="digital marketing agency kanpur, best seo company kanpur, social media marketing kanpur"
        canonical="/"
      />
      {/* Hero */}
      <section id="home" className="hero">
        <div className="container" data-aos="fade-up">
          <div className="text-center mb-5">
            <p className="hero-display-center">
              ONE STOP FOR DIGITAL<br />
              <span className="hero-blue">GROWTH</span> &amp; REAL REVENUE
            </p>
            <RotatingTagline compact />
          </div>

          <div className="text-center mx-auto pt-4" style={{ maxWidth: '760px', borderTop: '1px solid var(--color-rule)' }}>
            <h1 className="hero-sub-title mx-auto">SEO, Paid Media &amp; Web Growth Agency in Kanpur</h1>
            <p className="lead mb-4 opacity-75 mx-auto">
              At Zed Elevate Digital, we help businesses in Kanpur and across India dominate search rankings, attract quality leads, and turn digital traffic into real revenue. From laser-focused SEO to high-converting ad campaigns — we build strategies that actually work.
            </p>
            <p className="small mb-4 mx-auto" style={{ fontFamily: 'var(--font-outlier)', color: 'var(--color-muted)' }}>200+ BRANDS · 5× AVERAGE ROI</p>
            <div className="d-flex flex-wrap gap-3 justify-content-center align-items-center">
              <a href="#portfolio" className="btn-neon">VIEW OUR WORK</a>
              <a href="https://calendly.com/zedelevatedigital/30min" className="btn-neon-outline">
                BOOK NOW <i className="bi bi-arrow-down"></i>
              </a>
              <a
                href="https://wa.me/917348144937?text=Hi%20Zed%20Elevate%2C%20I%20want%20to%20claim%20my%20Free%20Social%20Media%20Audit."
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none fw-semibold d-inline-flex align-items-center gap-2 ms-2"
                style={{ color: 'var(--color-ink)' }}
              >
                <i className="bi bi-whatsapp text-success"></i> WhatsApp
              </a>
            </div>
          </div>

          <div className="triage-strip">
            <button type="button" onClick={() => handleTriageClick('01')} className="triage-pill">SEO &amp; Google Ranking <i className="bi bi-arrow-right"></i></button>
            <button type="button" onClick={() => handleTriageClick('02')} className="triage-pill">Paid Ads &amp; Lead Gen <i className="bi bi-arrow-right"></i></button>
            <button type="button" onClick={() => handleTriageClick('03')} className="triage-pill">Social Media &amp; Branding <i className="bi bi-arrow-right"></i></button>
          </div>
        </div>
      </section>

      {/* Logo Loop */}
      <section className="logo-loop-section">
        <div className="logo-loop-container">
          <div className="logo-track">
            {['Design', 'Development', 'Marketing', 'SMM', 'Video Editing', 'Automation', 'Design', 'Development', 'Marketing', 'SMM', 'Video Editing', 'Automation'].map((text, i) => (
              <a href="#" className="logo-item" key={i}>
                <span className="logo-text">{text}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section-padding">
        <div className="container" data-aos="fade-up">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="neon-text display-5 fw-bold mb-4">We're Not an Agency.<br />We're Your Growth Partner.</h2>
              <p className="fs-5 opacity-75 mb-3">Zed Elevate Digital was born from a simple belief: every great business deserves to be found online.</p>
              <p className="opacity-75 mb-3">Founded and rooted in Kanpur, we combine hyper-local market intelligence with world-class digital strategies to help brands of every size dominate their space online. We've seen too many great businesses stay invisible — not because their product isn't exceptional, but because their digital presence doesn't do them justice. That's where we come in.</p>
              <p className="opacity-75">Our team of SEO specialists, performance marketers, content creators, and web strategists exist for one purpose: to build a digital engine that runs 24/7, bringing qualified customers to your door while you focus on running your business.</p>
              <div className="mt-4"><Link to="/about" className="btn-neon" style={{ padding: '10px 30px', fontSize: '0.9rem' }}>Learn More</Link></div>
            </div>
            <div className="col-lg-6">
              <img src="/images/about-agency.jpg" className="img-fluid rounded-4" alt="About Zed Elevate" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding band-blue-tint">
        <div className="container">
          <div className="editorial-card-lg" data-aos="fade-up">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3">
              <div>
                <h2 className="display-5 mb-1">Results in <span className="neon-text">Numbers</span></h2>
                <p className="mb-0 opacity-75">Measured across Kanpur and Uttar Pradesh.</p>
              </div>
              <a href="#contact" className="btn-neon">Get Your Free Audit</a>
            </div>
            <div className="editorial-divided-grid">
              {[
                { value: '200+', label: 'Brands Elevated', desc: 'From local shops to large enterprises across Uttar Pradesh' },
                { value: '98%', label: 'Client Retention', desc: 'Clients stay because results speak louder than promises' },
                { value: '5×', label: 'Average ROI', desc: 'Measured across SEO, PPC and social media campaigns' },
                { value: '#1', label: 'Local Rankings', desc: 'Consistently securing Page 1 & Map Pack rankings for clients' },
              ].map((s, i) => (
                <div className="editorial-divided-cell" key={i}>
                  <div className="editorial-step-num">{s.value}</div>
                  <h5 className="fw-bold mb-2">{s.label}</h5>
                  <p className="small opacity-75 mb-0">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4">Everything You Need to <span className="neon-text">Win Online</span></h2>
            <p className="opacity-75 fs-5 mx-auto" style={{ maxWidth: '700px' }}>From building your search presence from the ground up to running campaigns that deliver leads overnight.</p>
          </div>
          <div className="bento-services-grid">
            {[
              { num: '01', icon: 'bi-search', title: 'Search Engine Optimisation (SEO)', sub: 'Rank on Page 1', link: '/services/website-seo', tags: ['TECHNICAL SEO', 'ON-PAGE SEO', 'LINK BUILDING', 'LOCAL SEO'] },
              { num: '02', icon: 'bi-bullseye', title: 'PPC & Google Ads', sub: 'Maximum ROI', link: '/services/paid-ads', tags: ['GOOGLE ADS', 'META ADS', 'RETARGETING', 'DISPLAY ADS'] },
              { num: '03', icon: 'bi-megaphone', title: 'Social Media Marketing', sub: 'Build Your Brand', link: '/services/social-media', tags: ['INSTAGRAM', 'FACEBOOK', 'LINKEDIN', 'REELS & SHORTS'] },
              { num: '04', icon: 'bi-pen', title: 'Content Marketing', sub: 'Content That Converts', link: '/services/branding', tags: ['BLOG WRITING', 'LANDING PAGES', 'VIDEO SCRIPTS', 'CASE STUDIES'] },
              { num: '05', icon: 'bi-laptop', title: 'Website Design & Development', sub: 'Your Digital Salesperson', link: '/services/designing', tags: ['WORDPRESS', 'E-COMMERCE', 'CRO', 'SPEED OPTIMISATION'] },
              { num: '06', icon: 'bi-geo-alt', title: 'Local SEO & Google Business', sub: 'Dominate Near Me', link: '/services/website-seo', tags: ['GOOGLE BUSINESS', 'MAP PACK', 'LOCAL CITATIONS', 'REVIEW STRATEGY'] },
            ].map((s, i) => (
              <Link
                to={s.link}
                className={`bento-card ${highlightedService === s.num ? 'bento-card--highlighted' : ''}`}
                key={i}
                onMouseEnter={() => setHighlightedService(null)}
              >
                <div>
                  <div className="bento-card-top">
                    <span className="bento-icon-circle"><i className={`bi ${s.icon}`}></i></span>
                    <span className="bento-num">{s.num}</span>
                  </div>
                  <h3 className="bento-title">{s.title}</h3>
                  <p className="bento-desc">{s.sub}</p>
                  <div className="bento-tags">
                    {s.tags.map((tag, tIdx) => (
                      <span className="bento-tag" key={tIdx}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="bento-card-bottom">
                  <span className="bento-footer-label">Explore Service</span>
                  <span className="bento-arrow"><i className="bi bi-arrow-right"></i></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section-padding band-black" id="portfolio">
        <div className="projects-bg-hero"></div>
        <div className="container position-relative">
          <div className="section-header-modern text-center" data-aos="fade-up">
            <span className="project-category-badge">Our Portfolio</span>
            <h2 className="section-title-modern">Selected <span className="neon-text">Works</span></h2>
            <p className="text-white-50 mt-4 mx-auto" style={{ maxWidth: '600px' }}>
              A collection of our most impactful digital transformations and creative executions.
            </p>
          </div>
          <div className="row g-4 mb-5">
            {[
              { title: "Banarasi Saree House", category: "Branding", img: "/banaras.jpg?v=final" },
              { title: "Rajasthan Heritage", category: "Branding", img: "/rajasthan.jpg?v=final" },
              { title: "Diwali Campaign", category: "Marketing", img: "/diwali.jpg?v=final" },
              { title: "Wedding Marketing", category: "Marketing", img: "/wedding.jpg?v=final" }
            ].map((p, i) => (
              <div className="col-lg-6" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="project-card-modern">
                  <div className="project-image-container">
                    <img src={p.img} alt={p.title} />
                    <div className="project-overlay">
                      <div className="w-100">
                        <span className="project-category-badge">{p.category}</span>
                        <h3 className="project-title-modern">{p.title}</h3>
                        <Link to="/projects" className="project-link-modern">Explore Project <i className="bi bi-arrow-right"></i></Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5" data-aos="fade-up">
            <Link to="/projects" className="btn-neon">VIEW ALL PROJECTS</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-padding">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="display-4 fw-bold">Real Businesses. <span className="neon-text">Real Results.</span></h2>
            <p className="text-white-50 mx-auto" style={{ maxWidth: '600px' }}>Don't take our word for it. Here's what our clients say after partnering with Zed Elevate Digital.</p>
          </div>

          <div className="testimonials-wrapper">
            <div className="testimonials-track">
              {[
                { initials: 'RV', name: 'Dr. Rajesh Verma', role: 'Multi-Specialty Clinic, Kanpur', text: 'Before Zed Elevate, our clinic was invisible on Google. Within 4 months, we were ranking for our most important keywords and our new patient enquiries tripled. The team genuinely cares about your growth, not just your retainer.', bg: 'var(--color-paper-3)', color: 'var(--color-accent)' },
                { initials: 'PS', name: 'Priya Sharma', role: 'Founder, Clothing Brand, Kanpur', text: 'Our e-commerce sales increased by 180% in 6 months after Zed Elevate took over our Google Ads and SEO. What I love most is the complete transparency — I know exactly what\'s happening with my budget at all times.', bg: 'var(--color-paper-3)', color: 'var(--color-accent)' },
                { initials: 'AK', name: 'Amit Khanna', role: 'Director, Real Estate Agency, Kanpur', text: 'We tried three agencies before Zed Elevate. None of them gave us the local SEO results we needed. Within 60 days, we were in the Google Map Pack for \'real estate Kanpur\'. Our enquiries haven\'t stopped since.', bg: 'var(--color-paper-3)', color: 'var(--color-accent)' },
              ].concat([
                { initials: 'RV', name: 'Dr. Rajesh Verma', role: 'Multi-Specialty Clinic, Kanpur', text: 'Before Zed Elevate, our clinic was invisible on Google. Within 4 months, we were ranking for our most important keywords and our new patient enquiries tripled. The team genuinely cares about your growth, not just your retainer.', bg: 'var(--color-paper-3)', color: 'var(--color-accent)' },
                { initials: 'PS', name: 'Priya Sharma', role: 'Founder, Clothing Brand, Kanpur', text: 'Our e-commerce sales increased by 180% in 6 months after Zed Elevate took over our Google Ads and SEO. What I love most is the complete transparency — I know exactly what\'s happening with my budget at all times.', bg: 'var(--color-paper-3)', color: 'var(--color-accent)' },
                { initials: 'AK', name: 'Amit Khanna', role: 'Director, Real Estate Agency, Kanpur', text: 'We tried three agencies before Zed Elevate. None of them gave us the local SEO results we needed. Within 60 days, we were in the Google Map Pack for \'real estate Kanpur\'. Our enquiries haven\'t stopped since.', bg: 'var(--color-paper-3)', color: 'var(--color-accent)' },
              ]).map((t, i) => (
                <div className="testimonial-card" key={i}>
                  <i className="bi bi-quote quote-icon"></i>
                  <div className="testimonial-header">
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: t.bg, color: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.2rem', marginRight: '15px', flexShrink: 0 }}>{t.initials}</div>
                    <div className="testimonial-info">
                      <h5>{t.name}</h5>
                      <p>{t.role}</p>
                    </div>
                  </div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="text-warning mt-3">
                    <i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding band-black">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="display-4 fw-bold">Kanpur Has Many Agencies.<br /><span className="neon-text">Here's Why Businesses Choose Us.</span></h2>
          </div>
          <div className="row g-4">
            {[
              { title: 'We Only Win When You Win', desc: 'Our KPIs are tied to your revenue goals — not vanity metrics like impressions or follower counts. If your numbers don\'t grow, we haven\'t done our job.' },
              { title: 'Full Transparency, Always', desc: 'Live performance dashboards, weekly summaries, and detailed monthly reports. You\'ll always know exactly where your budget is going and what it\'s achieving.' },
              { title: 'A Dedicated Account Manager', desc: 'You get a real person — not a ticket number. Your dedicated account manager is available, responsive, and invested in your growth as much as you are.' },
              { title: '360° In-House Expertise', desc: 'SEO, paid ads, social media, content, and web design — all under one roof, no outsourcing. Your strategy is coherent, integrated, and always on-brand.' },
              { title: 'Deep Market Knowledge', desc: 'We live in this market. We understand Kanpur\'s consumers, its competition, and its nuances in a way that out-of-city agencies simply can\'t replicate.' },
              { title: 'No Lock-In Contracts', desc: 'We don\'t trap you in long-term agreements. We earn your business every single month through performance, trust, and results. Simple as that.' },
            ].map((item, i) => (
              <div className="col-md-6" key={i} data-aos="fade-up" data-aos-delay={(i % 2) * 100}>
                <div className="glass-card h-100">
                  <h4 className="neon-text">{item.title}</h4>
                  <p className="opacity-75 mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pricing-section">
        <div className="pricing-bg-hero"></div>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="display-4 fw-bold">Plans Tailored for <span className="neon-text">Growth</span></h2>
            <p className="text-white-50 mx-auto" style={{ maxWidth: '600px' }}>Choose the perfect plan to elevate your digital presence and start dominating your market.</p>
          </div>
          <div className="row g-4 justify-content-center">
            {[
              {
                title: 'BASIC PLAN',
                price: '3,999',
                features: ['10 Social Media Posts (Graphics)', '12 Reels / Short Videos', 'Basic Caption Writing', 'Hashtag Research', 'Basic Page Management'],
                popular: false,
                btnText: 'GET STARTED',
                subtitle: 'Best for small businesses starting online'
              },
              {
                title: 'PREMIUM PLAN',
                price: '6,999',
                features: ['15 Social Media Posts', '12 Reels / High Quality Videos', 'Advanced Video Editing', 'Content Strategy + Planning', 'Branding Support', 'Priority Support', 'Meta Ads Management'],
                popular: true,
                btnText: 'MOST POPULAR',
                subtitle: 'Best for brands who want fast growth 🚀'
              },
              {
                title: 'CUSTOM PLAN',
                price: 'CUSTOM',
                features: ['Everything in Premium', 'Personal Brand Strategy', 'Influencer Marketing', 'E-commerce Automation', 'High-End Video Production', 'Dedicated Growth Team'],
                popular: false,
                btnText: 'CONTACT US',
                subtitle: 'Tailored solutions for large scale dominance'
              }
            ].map((plan, i) => (
              <div className="col-lg-4 col-md-6" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <div className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                  {plan.popular && <div className="popular-tag">MOST POPULAR</div>}
                  <h3 className="fw-bold mb-3">{plan.title}</h3>
                  <div className="price-amount">
                    {plan.price !== 'CUSTOM' && <span style={{ fontSize: '1.5rem', verticalAlign: 'super' }}>₹</span>}
                    {plan.price}
                    {plan.price !== 'CUSTOM' && <span className="price-period">/mo</span>}
                  </div>
                  <p className="small opacity-75 mb-4" style={{ minHeight: '40px' }}>{plan.subtitle}</p>
                  <ul className="pricing-features">
                    {plan.features.map((feature, idx) => (
                      <li key={idx}><i className="bi bi-check2-circle"></i> {feature}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="btn-pricing">{plan.btnText}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding band-blue-tint">
        <div className="container">
          <div className="editorial-card-lg" data-aos="fade-up">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3">
              <div>
                <h2 className="display-5 mb-2">From First Call to <span className="neon-text">First Result</span></h2>
                <p className="opacity-75 mb-0">A clear, proven process that eliminates guesswork and gets you growing faster.</p>
              </div>
              <a href="#contact" className="btn-neon">Request a callback <i className="bi bi-arrow-down"></i></a>
            </div>
            <div className="editorial-divided-grid">
              {processSteps.map((step, i) => (
                <button
                  type="button"
                  className={`editorial-divided-cell editorial-step-btn text-start ${activeStep === i ? 'is-active' : ''}`}
                  key={i}
                  onClick={() => setActiveStep(i)}
                >
                  <div className="editorial-step-num">{step.num}</div>
                  <h5 className="fw-bold mb-2">{step.title}</h5>
                  <p className="small opacity-75 mb-0">{step.desc}</p>
                </button>
              ))}
            </div>
            <div className="process-live-bar mt-4">
              <span className="process-live-dot" aria-hidden="true"></span>
              <span className="small fw-semibold">{processSteps[activeStep].deliverable}</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" id="faq">
        <div className="container">
          <div className="row align-items-start g-5">
            <div className="col-lg-5" data-aos="fade-up">
              <h2 className="display-4 mb-4">Common <span className="neon-text">Questions</span></h2>
              <p className="fs-5 opacity-75 mb-4">Everything you need to know before partnering with us. Can't find your answer?</p>
              <div className="faq-callout-sand">
                <h4 className="mb-2" style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>Not sure what to ask first?</h4>
                <p className="small opacity-75 mb-3">Book a quick 30-minute call and we'll audit your website and ads live.</p>
                <a href="#contact" className="btn-neon-outline">Talk to an Expert</a>
              </div>
            </div>
            <div className="col-lg-7" data-aos="fade-up" data-aos-delay="100">
              <div className="accordion" id="faqAccordion">
                {[
                  { q: 'What digital marketing services does Zed Elevate offer in Kanpur?', a: 'Zed Elevate Digital offers a complete suite of services including SEO, PPC advertising (Google Ads & Meta Ads), social media marketing and management, content marketing and copywriting, website design and development, and local SEO / Google Business Profile optimisation — all tailored for businesses in Kanpur and across Uttar Pradesh.' },
                  { q: 'How long does SEO take to show results in Kanpur?', a: 'SEO is a long-term, compounding investment. Most businesses begin seeing meaningful ranking improvements within 3 to 6 months. For local SEO in Kanpur — especially Google Maps and "near me" searches — we often see results sooner.' },
                  { q: 'Do you work with small businesses and startups in Kanpur?', a: 'Absolutely. We work with businesses of all sizes — from solo entrepreneurs and local shops to established companies and e-commerce brands. We create bespoke strategies that fit your budget and growth stage.' },
                  { q: 'How much does digital marketing cost in Kanpur?', a: 'Our packages are flexible and tied to your specific goals. Pricing depends on which services you need, your industry competitiveness, and your growth targets. We offer a completely free audit and strategy call.' },
                  { q: 'What makes Zed Elevate different from other digital agencies in Kanpur?', a: 'Three things: our relentless focus on measurable ROI (not vanity metrics), our radical transparency (live dashboards, no hidden fees), and our genuine local expertise in Kanpur\'s market. We also don\'t use lock-in contracts.' },
                  { q: 'Can you help my business rank on Google Maps in Kanpur?', a: 'Yes — this is one of our core specialisations. We\'ve placed dozens of Kanpur businesses at the top of Google Maps for their most valuable keywords through precise local SEO.' },
                  { q: 'How will I know if my campaigns are actually working?', a: 'Every client gets a dedicated account manager, weekly performance summaries, full access to a live reporting dashboard, and a detailed monthly report. We track leads, sales, calls, and revenue — not just clicks.' },
                ].map((faq, i) => (
                  <div className="accordion-item faq-item-white mb-3" key={i}>
                    <h2 className="accordion-header">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#faq${i}`}>
                        {faq.q}
                      </button>
                    </h2>
                    <div id={`faq${i}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                      <div className="accordion-body">{faq.a}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Footer CTA */}
      <section className="section-padding band-blue-solid">
        <div className="container text-center" data-aos="zoom-in">
          <h2 className="display-3 fw-bold mb-4">Ready to Become <br /><span className="neon-text">Impossible to Ignore?</span></h2>
          <p className="fs-5 opacity-75 mx-auto mb-5" style={{ maxWidth: '600px' }}>Book a free 30-minute strategy session. No sales pitch. Just an honest look at where you stand online — and a clear plan to get you ahead of your competition.</p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <a href="#contact" className="btn-neon">Get Your Free Audit</a>
            <a href="tel:+917348144937" className="btn-neon-outline"><i className="bi bi-telephone-fill me-2"></i>Call Us Now</a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-padding">
        <div className="container">
          <div className="contact-dark-shell">
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-7" data-aos="fade-up">
                <div className="contact-booking-card">
                  <iframe
                    src="https://calendly.com/zedelevatedigital/30min?hide_gdpr_banner=1&amp;hide_event_type_details=1&amp;primary_color=00f3ff&amp;text_color=ffffff&amp;background_color=0a0b10"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    title="Select a Date &amp; Time - Calendly"
                    style={{ borderRadius: '16px', background: '#0a0b10', width: '100%', height: '100%', minHeight: '660px', display: 'block', border: 'none' }}
                  ></iframe>
                </div>
              </div>

              <div className="col-lg-5 d-flex flex-column justify-content-between p-3 p-md-4" data-aos="fade-up" data-aos-delay="100">
                <div>
                  <h2 className="display-4 mb-3">Let's Connect</h2>
                  <p className="mb-4" style={{ color: 'rgba(255, 255, 255, 0.72)' }}>
                    Book a free 30-minute strategy session or reach out directly. No sales pitch—just a clear plan to grow your business.
                  </p>

                  <div className="d-flex flex-wrap gap-2 mb-5">
                    <a href="tel:+917348144937" className="contact-dark-pill">
                      <i className="bi bi-telephone-fill"></i> Call +91 7348144937
                    </a>
                    <a
                      href="https://wa.me/917348144937?text=Hi%20Zed%20Elevate%2C%20I%20want%20to%20claim%20my%20Free%20Social%20Media%20Audit."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-dark-pill"
                    >
                      <i className="bi bi-whatsapp text-success"></i> WhatsApp
                    </a>
                  </div>

                  <div className="mb-4">
                    <p className="mb-1 small" style={{ color: 'rgba(255, 255, 255, 0.56)' }}>Email Us</p>
                    <p className="mb-0 fw-bold fs-5" style={{ color: '#ffffff' }}>zedelevatedigital@gmail.com</p>
                  </div>
                  <div className="mb-4">
                    <p className="mb-1 small" style={{ color: 'rgba(255, 255, 255, 0.56)' }}>Call Us</p>
                    <p className="mb-0 fw-bold fs-5" style={{ color: '#ffffff' }}>+91 7348144937</p>
                  </div>
                </div>

                <div className="p-4 rounded-4" style={{ background: 'rgba(255, 255, 255, 0.06)', border: '1px solid rgba(255, 255, 255, 0.14)' }}>
                  <h5 className="fw-bold mb-2">Free Social Media Audit</h5>
                  <p className="small mb-3" style={{ color: 'rgba(255, 255, 255, 0.72)' }}>Get a quick review of your profile and discover how to improve your growth.</p>
                  <a href="https://wa.me/+917348144937?text=Hi%20Zed%20Elevate%2C%20I%20want%20to%20claim%20my%20Free%20Social%20Media%20Audit." className="contact-dark-pill">CLAIM FREE AUDIT</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
