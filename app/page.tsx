
import React from "react";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ServiceIcon({ type }: { type: string }) {
  const paths: Record<string, React.ReactNode> = {
    wallet: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18M16 15h2" /></>,
    transfer: <><path d="M4 8h15l-4-4M20 16H5l4 4" /></>,
    bills: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
    gift: <><rect x="3" y="9" width="18" height="12" rx="2" /><path d="M12 9v12M3 13h18M12 9H8a2 2 0 1 1 2-2c0 2 2 2 2 2Zm0 0h4a2 2 0 1 0-2-2c0 2-2 2-2 2Z" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    rewards: <><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></>
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}

const services = [
  {
    type: "wallet",
    title: "Everyday banking",
    description: "Manage your money in one place, with a clearer view of your balance and activity."
  },
  {
    type: "transfer",
    title: "Transfers and payments",
    description: "A simpler way to manage transfers and everyday financial transactions."
  },
  {
    type: "bills",
    title: "Bills and airtime",
    description: "Stay connected and take care of essential payments from one experience."
  },
  {
    type: "gift",
    title: "Gift cards",
    description: "Explore gift card trading through supported verification and exchange services."
  },
  {
    type: "globe",
    title: "Global marketplace",
    description: "Discover international products and connect with vendors for sourcing opportunities."
  },
  {
    type: "rewards",
    title: "Rewards and cashback",
    description: "Discover eligible rewards and benefits as the platform grows."
  }
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container nav-inner">
          <a href="#" className="brand" aria-label="AiL Mobile Bank home">
            <span className="brand-symbol">AiL</span>
            <span className="brand-name">Mobile Bank</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#services">Our services</a>
            <a href="#about">About us</a>
            <a href="#security">Security</a>
          </nav>

          <a href="#get-started" className="button button-primary nav-cta">
            Get started <ArrowIcon />
          </a>

          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span></span><span></span><span></span>
            </summary>
            <nav aria-label="Mobile navigation">
              <a href="#services">Our services</a>
              <a href="#about">About us</a>
              <a href="#security">Security</a>
              <a href="#get-started">Get started</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="section-label">A NEW WAY TO MOVE MONEY</div>
            <h1>
              More than a bank.
              <span>Your money. Your world.</span>
            </h1>
            <p>
              One thoughtful financial experience for everyday banking,
              payments and opportunities beyond borders.
            </p>
            <div className="hero-actions">
              <a href="#get-started" className="button button-primary">
                Discover AiL Mobile Bank <ArrowIcon />
              </a>
              <a href="#services" className="text-link">
                Explore our services
              </a>
            </div>
            <div className="hero-note">
              <span className="note-mark"><CheckIcon /></span>
              Built with a global outlook, starting in Nigeria.
            </div>
          </div>

          <div className="hero-visual" aria-label="Illustrative mobile banking interface">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
            <div className="gold-disc"></div>

            <div className="phone-frame">
              <div className="phone-top">
                <span>9:41</span>
                <span className="phone-camera"></span>
                <span>•••</span>
              </div>
              <div className="phone-content">
                <div className="phone-greeting">
                  <div>
                    <small>WELCOME TO</small>
                    <strong>AiL Mobile Bank</strong>
                  </div>
                  <span className="profile-dot">A</span>
                </div>
                <div className="balance-card">
                  <small>ILLUSTRATIVE BALANCE</small>
                  <strong>₦ 250,000.00</strong>
                  <span>Example interface preview</span>
                  <div className="balance-decoration">AiL</div>
                </div>
                <div className="quick-heading">Quick actions</div>
                <div className="quick-actions">
                  <div><span>↗</span><small>Transfer</small></div>
                  <div><span>＋</span><small>Add money</small></div>
                  <div><span>▤</span><small>Pay bills</small></div>
                </div>
                <div className="activity-heading">
                  <strong>Recent activity</strong>
                  <small>Preview</small>
                </div>
                <div className="activity-row">
                  <span className="activity-icon">↗</span>
                  <div><strong>Transfer</strong><small>Example transaction</small></div>
                  <b>− ₦5,000</b>
                </div>
                <div className="activity-row">
                  <span className="activity-icon">＋</span>
                  <div><strong>Wallet funding</strong><small>Example transaction</small></div>
                  <b className="positive">+ ₦20,000</b>
                </div>
              </div>
              <div className="phone-bottom">
                <span className="active-tab">⌂<small>Home</small></span>
                <span>⇄<small>Payments</small></span>
                <span>▣<small>Cards</small></span>
                <span>◯<small>Profile</small></span>
              </div>
            </div>

            <div className="floating-note">
              <span className="floating-check"><CheckIcon /></span>
              <div><strong>One experience</strong><small>Many possibilities</small></div>
            </div>
          </div>
        </div>
        <div className="hero-bottom-line"></div>
      </section>

      <section className="intro-section section" id="about">
        <div className="container intro-grid">
          <div>
            <div className="section-label">THE AiL APPROACH</div>
            <h2 className="section-title">
              Financial services should feel <span className="gold-text">simpler.</span>
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              Your financial life is connected. Your payments, everyday
              purchases, savings goals and global opportunities all matter.
            </p>
            <p>
              AiL Mobile Bank is being designed to bring these experiences
              together in one accessible digital platform.
            </p>
            <a href="#services" className="underlined-link">
              Discover what we're building <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="services-heading">
            <div>
              <div className="section-label">ONE CONNECTED PLATFORM</div>
              <h2 className="section-title">
                More possibilities.<br />One place to start.
              </h2>
            </div>
            <p className="section-description">
              A growing collection of financial and commerce experiences,
              designed around the way people live and do business.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">
                  <ServiceIcon type={service.type} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-arrow"><ArrowIcon /></span>
              </article>
            ))}
          </div>
          <p className="service-disclaimer">
            Features are subject to availability, partner integration,
            verification requirements and applicable regulations.
          </p>
        </div>
      </section>

      
<section className="section lifestyle-section">
  <div className="container lifestyle-grid">
    <div className="lifestyle-visual">
      <div className="photo-frame">
        <img
          src="/images/ail-woman-phone.jpg"
          alt="Woman using her smartphone in a refined modern setting"
          className="lifestyle-photo"
        />
      </div>
      <div className="photo-caption">
        <span className="gold-line"></span>
        <span>Designed around real life.</span>
      </div>
    </div>

    <div className="lifestyle-copy">
      <div className="section-label">MADE FOR YOUR EVERYDAY</div>
      <h2 className="section-title">
        Your ambitions don't stop at your <span className="gold-text">wallet.</span>
      </h2>
      <p className="section-description">
        Whether you're managing everyday payments, exploring new
        opportunities or connecting with the wider world, your
        financial tools should move with you.
      </p>
      <ul className="benefit-list">
        <li><span><CheckIcon /></span> A connected digital experience</li>
        <li><span><CheckIcon /></span> Simple, clear navigation</li>
        <li><span><CheckIcon /></span> Designed with people in mind</li>
      </ul>
      <a href="#get-started" className="button button-primary">
        Explore AiL <ArrowIcon />
      </a>
    </div>
  </div>
</section>

      <section className="section security-section" id="security">
        <div className="container security-grid">
          <div className="security-main">
            <div className="section-label">TRUST MATTERS</div>
            <h2 className="section-title">
              A financial experience built around <span className="gold-text">responsibility.</span>
            </h2>
            <p className="section-description">
              Financial technology must be built with care. Our approach
              prioritises responsible infrastructure, transparent processes
              and appropriate safeguards.
            </p>
          </div>
          <div className="security-points">
            <div className="security-point">
              <span className="security-number">01</span>
              <div><h3>Responsible partnerships</h3><p>Financial services will be delivered through appropriately authorised partners where required.</p></div>
            </div>
            <div className="security-point">
              <span className="security-number">02</span>
              <div><h3>Identity and verification</h3><p>Appropriate identity checks and verification processes will support eligible services.</p></div>
            </div>
            <div className="security-point">
              <span className="security-number">03</span>
              <div><h3>Security-conscious design</h3><p>We are designing with account protection, privacy and transaction integrity in mind.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-section" id="get-started">
        <div className="container closing-inner">
          <div className="section-label">THE NEXT CHAPTER STARTS HERE</div>
          <h2>Make room for what's next.</h2>
          <p>
            Discover the future we're building at AiL Mobile Bank.
          </p>
          <a href="mailto:ayanfeinnovationlabsinfo@gmail.com" className="button button-gold">
            Contact our team <ArrowIcon />
          </a>
          <span className="closing-decoration">AiL</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a href="#" className="brand">
              <span className="brand-symbol">AiL</span>
              <span className="brand-name">Mobile Bank</span>
            </a>
            <p>Your Money. Your World.</p>
          </div>
          <div className="footer-links">
            <div><strong>Explore</strong><a href="#services">Services</a><a href="#about">About</a></div>
            <div><strong>Information</strong><a href="#security">Security</a><a href="#get-started">Contact</a></div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} AiL Mobile Bank.</span>
          <span>Created by Ayanfe Innovation Labs Limited.</span>
        </div>
        <div className="container footer-legal">
          AiL Mobile Bank is a developing financial technology platform.
          It is not represented as a licensed bank. Availability of services
          depends on applicable regulatory approvals and authorised partners.
        </div>
      </footer>

    </main>
  );
}

