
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
              <div className="photo-placeholder">
                <div className="placeholder-mark">AiL</div>
                <div className="placeholder-phone">
                  <div className="placeholder-screen">
                    <span></span><span></span><span></span>
                  </div>
                </div>
                <p>THE AiL MOBILE BANK EXPERIENCE</p>
                <small>Promotional photography placement</small>
              </div>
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
          <a href="mailto:info@ayanfe-innovation-labs.vercel.app" className="button button-gold">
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

      <style jsx global>{`
        .site-header{height:82px;background:#fff;border-bottom:1px solid #eeede9;position:sticky;top:0;z-index:20}
        .nav-inner{height:100%;display:flex;align-items:center;justify-content:space-between}
        .brand{display:inline-flex;align-items:center;gap:10px;font-family:Manrope,sans-serif;font-weight:800}
        .brand-symbol{width:42px;height:42px;background:#272622;color:#c6a66c;display:grid;place-items:center;border-radius:9px;font-size:17px;letter-spacing:-1px}
        .brand-name{font-size:16px;letter-spacing:-.5px}
        .desktop-nav{display:flex;align-items:center;gap:38px}
        .desktop-nav a{font-size:13px;color:#64635e;transition:color .2s}
        .desktop-nav a:hover{color:#98733d}
        .nav-cta{min-height:44px;padding:0 19px;font-size:12px}
        .nav-cta svg,.hero-actions svg,.button svg,.underlined-link svg,.service-arrow svg{width:17px;height:17px}
        .mobile-menu{display:none}
        .hero{position:relative;overflow:hidden;background:#fbfaf8}
        .hero-grid{min-height:650px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:45px;padding-top:55px;padding-bottom:60px}
        .hero-copy{position:relative;z-index:2;padding-bottom:20px}
        .hero h1{font-family:Manrope,sans-serif;font-size:clamp(45px,5.3vw,68px);font-weight:800;letter-spacing:-3.5px;line-height:1.1;margin-top:24px;max-width:620px}
        .hero h1 span{display:block;color:#a48652}
        .hero-copy>p{max-width:490px;margin-top:25px;color:#77756e;font-size:16px;line-height:1.9}
        .hero-actions{display:flex;align-items:center;gap:25px;flex-wrap:wrap;margin-top:34px}
        .text-link{font-size:12px;font-weight:700;border-bottom:1px solid #c6a66c;padding-bottom:4px}
        .hero-note{display:flex;align-items:center;gap:10px;margin-top:43px;color:#77756e;font-size:12px}
        .note-mark,.floating-check{width:23px;height:23px;border-radius:50%;background:#eee8dc;color:#98733d;display:grid;place-items:center}
        .note-mark svg,.floating-check svg{width:13px;height:13px}
        .hero-visual{min-height:555px;position:relative;display:flex;justify-content:center;align-items:center}
        .visual-orbit{position:absolute;border:1px solid #e9e3d8;border-radius:50%;transform:rotate(-25deg)}
        .orbit-one{width:490px;height:340px}
        .orbit-two{width:540px;height:410px;transform:rotate(35deg)}
        .gold-disc{position:absolute;width:360px;height:360px;border-radius:50%;background:#f0ebe2;right:0;top:95px}
        .phone-frame{position:relative;z-index:2;width:265px;min-height:490px;padding:12px 13px 15px;border:7px solid #282723;border-radius:35px;background:#fff;box-shadow:0 28px 70px #25231e24;transform:rotate(3deg)}
        .phone-top{height:22px;display:flex;align-items:center;justify-content:space-between;font-size:9px;font-weight:700;padding:0 6px}
        .phone-camera{width:48px;height:10px;background:#282723;border-radius:20px}
        .phone-content{padding:14px 6px 10px}
        .phone-greeting{display:flex;justify-content:space-between;align-items:center}
        .phone-greeting small,.balance-card small{display:block;font-size:7px;color:#96938c;letter-spacing:1px}
        .phone-greeting strong{font-size:11px;display:block;margin-top:3px}
        .profile-dot{width:27px;height:27px;border-radius:50%;display:grid;place-items:center;background:#eee8dc;color:#98733d;font-size:11px;font-weight:700}
        .balance-card{position:relative;overflow:hidden;background:#292823;color:#fff;border-radius:12px;padding:17px;margin-top:20px}
        .balance-card small{color:#d2c5ad}
        .balance-card strong{display:block;font-size:20px;margin-top:10px;letter-spacing:-.6px}
        .balance-card>span{display:block;font-size:7px;color:#c7c3b9;margin-top:5px}
        .balance-decoration{position:absolute;right:13px;bottom:0;font-size:45px;font-weight:800;color:#ffffff0d}
        .quick-heading,.activity-heading{font-size:10px;font-weight:700;margin-top:22px}
        .quick-actions{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-top:12px}
        .quick-actions div{text-align:center;background:#f7f6f3;border-radius:9px;padding:12px 3px 9px}
        .quick-actions span{display:block;font-size:17px;color:#a48652}
        .quick-actions small{display:block;font-size:7px;margin-top:5px;color:#666}
        .activity-heading{display:flex;justify-content:space-between;align-items:center}
        .activity-heading small{color:#a48652;font-size:8px}
        .activity-row{display:flex;align-items:center;gap:8px;margin-top:12px}
        .activity-icon{width:27px;height:27px;border-radius:50%;background:#f0ede6;display:grid;place-items:center;color:#98733d;font-size:13px}
        .activity-row div{flex:1}
        .activity-row strong{display:block;font-size:8px}
        .activity-row small{display:block;color:#999;font-size:7px}
        .activity-row b{font-size:8px}
        .activity-row .positive{color:#71815f}
        .phone-bottom{border-top:1px solid #eee;padding-top:10px;display:flex;justify-content:space-around;color:#aaa;font-size:14px}
         .phone-bottom span{display:flex;flex-direction:column;align-items:center;gap:3px}
        .phone-bottom small{font-size:7px}
        .phone-bottom .active-tab{color:#a48652}
        .floating-note{position:absolute;z-index:3;right:-4px;bottom:95px;background:#fff;box-shadow:0 12px 35px #29282316;border:1px solid #eeece6;border-radius:11px;padding:13px 16px;display:flex;gap:10px;align-items:center}
        .floating-note strong,.floating-note small{display:block}
        .floating-note strong{font-size:10px}
        .floating-note small{font-size:9px;color:#89877f;margin-top:2px}
        .hero-bottom-line{height:1px;background:#e9e6df}
        .intro-grid{display:grid;grid-template-columns:1fr 1fr;gap:100px;align-items:center}
        .intro-copy p{color:#77756e;line-height:1.95;font-size:15px;margin-bottom:17px}
        .underlined-link{display:inline-flex;align-items:center;gap:12px;margin-top:14px;font-size:12px;font-weight:700;border-bottom:1px solid #c6a66c;padding-bottom:7px}
        .services-section{background:#f8f7f4}
        .services-heading{display:flex;justify-content:space-between;align-items:end;gap:50px;margin-bottom:45px}
        .services-heading .section-description{max-width:390px;margin-bottom:5px}
        .services-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:17px}
        .service-card{position:relative;min-height:240px;background:#fff;border:1px solid #eeece6;border-radius:12px;padding:29px 27px;transition:transform .2s,border-color .2s}
        .service-card:hover{transform:translateY(-4px);border-color:#d5c5a8}
        .service-icon{width:43px;height:43px;border-radius:10px;background:#f4f0e8;color:#a48652;display:grid;place-items:center}
        .service-icon svg{width:22px;height:22px}
        .service-card h3{font-family:Manrope,sans-serif;font-size:17px;margin-top:23px;letter-spacing:-.4px}
        .service-card p{font-size:12px;color:#85837d;line-height:1.8;margin-top:9px;max-width:290px}
        .service-arrow{position:absolute;right:25px;top:29px;color:#b49a6c}
        .service-disclaimer{font-size:10px;color:#929087;margin-top:22px}
        .lifestyle-grid{display:grid;grid-template-columns:1fr 1fr;gap:100px;align-items:center}
        .lifestyle-visual{position:relative;padding:0 20px 30px 0}
        .photo-frame{background:#f1eee8;padding:18px;min-height:420px;border-radius:4px}
        .photo-placeholder{min-height:384px;position:relative;overflow:hidden;background:#e6e0d5;display:flex;flex-direction:column;align-items:center;justify-content:center}
        .placeholder-mark{position:absolute;top:20px;left:22px;color:#a48652;font-family:Manrope,sans-serif;font-weight:800;font-size:24px}
        .placeholder-phone{width:150px;height:265px;border:7px solid #292823;border-radius:25px;background:#fff;padding:12px;transform:rotate(-8deg);box-shadow:0 18px 35px #24242124}
        .placeholder-screen{height:100%;border-radius:13px;background:#f8f7f4;display:flex;flex-direction:column;justify-content:center;gap:13px;padding:18px}
        .placeholder-screen span{height:9px;background:#e6dfd2;border-radius:5px}
        .placeholder-screen span:nth-child(2){width:70%}
        .placeholder-screen span:nth-child(3){width:85%}
        .photo-placeholder>p{font-size:9px;letter-spacing:2px;font-weight:700;color:#777064;margin-top:27px}
        .photo-placeholder>small{font-size:9px;color:#89847a;margin-top:4px}
        .photo-caption{position:absolute;right:0;bottom:0;background:#fff;padding:13px 17px;display:flex;align-items:center;gap:10px;font-size:10px;color:#777}
        .photo-caption .gold-line{width:24px}
        .lifestyle-copy .section-description{margin-bottom:25px}
        .benefit-list{list-style:none;display:grid;gap:15px;margin:25px 0 32px}
        .benefit-list li{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600}
        .benefit-list li span{width:22px;height:22px;border-radius:50%;background:#f1ede5;color:#98733d;display:grid;place-items:center}
        .benefit-list svg{width:13px;height:13px}
        .security-section{background:#f8f7f4}
        .security-grid{display:grid;grid-template-columns:1fr 1fr;gap:90px}
        .security-points{display:grid;gap:0}
        .security-point{display:flex;gap:23px;padding:22px 0;border-bottom:1px solid #e5e2da}
        .security-point:first-child{padding-top:0}
        .security-number{font-family:Manrope,sans-serif;font-size:13px;color:#a48652;font-weight:800}
        .security-point h3{font-family:Manrope,sans-serif;font-size:15px}
        .security-point p{font-size:12px;line-height:1.8;color:#85837d;margin-top:6px}
        .closing-section{background:#282722;color:#fff;position:relative;overflow:hidden;text-align:center;padding:100px 0}
        .closing-inner{position:relative;z-index:1}
        .closing-section .section-label{color:#d2bd97;justify-content:center}
        .closing-section h2{font-family:Manrope,sans-serif;font-size:clamp(35px,5vw,55px);letter-spacing:-2px;line-height:1.2;margin-top:20px}
        .closing-section p{font-size:14px;color:#c4c0b6;margin:16px 0 28px}
        .closing-decoration{position:absolute;right:0;bottom:-95px;font-size:240px;font-weight:800;color:#ffffff08;line-height:1}
        .site-footer{background:#fff}
        .footer-main{padding:55px 0;display:flex;justify-content:space-between;gap:40px}
        .footer-brand>p{font-size:12px;color:#85837d;margin-top:13px}
        .footer-links{display:flex;gap:90px}
        .footer-links div{display:flex;flex-direction:column;gap:10px}
        .footer-links strong{font-size:11px;margin-bottom:4px}
        .footer-links a{font-size:11px;color:#77756e}
        .footer-links a:hover{color:#98733d}
        .footer-bottom{border-top:1px solid #eeece6;padding:20px 0;display:flex;justify-content:space-between;gap:20px;font-size:10px;color:#85837d}
        .footer-legal{font-size:9px;color:#99968e;padding:0 0 24px;line-height:1.7}
        @media(max-width:900px){
          .hero-grid{gap:10px}
          .hero h1{font-size:52px}
          .gold-disc{width:300px;height:300px}
          .floating-note{right:-8px}
          .intro-grid,.lifestyle-grid{gap:55px}
          .security-grid{gap:50px}
          .footer-links{gap:50px}
        }
        @media(max-width:680px){
          .site-header{height:70px}
          .desktop-nav,.nav-cta{display:none}
          .mobile-menu{display:block;position:relative}
          .mobile-menu summary{width:42px;height:42px;list-style:none;display:flex;flex-direction:column;justify-content:center;gap:5px;padding:10px;cursor:pointer}
          .mobile-menu summary::-webkit-details-marker{display:none}
          .mobile-menu summary span{height:2px;width:21px;background:#292823;border-radius:2px}
          .mobile-menu nav{position:absolute;right:0;top:52px;width:210px;background:#fff;border:1px solid #eeece6;box-shadow:0 12px 30px #24242118;padding:12px;display:grid;gap:3px}
          .mobile-menu nav a{padding:11px;font-size:13px;border-radius:5px}
          .mobile-menu nav a:hover{background:#f8f7f4}
          .hero-grid{grid-template-columns:1fr;padding-top:65px;padding-bottom:40px;gap:5px}
          .hero h1{font-size:clamp(43px,11vw,58px);letter-spacing:-2.5px}
          .hero-copy>p{font-size:14px}
          .hero-visual{min-height:500px;margin-top:10px}
          .phone-frame{transform:scale(.94) rotate(2deg)}
          .gold-disc{right:5%;top:90px}
          .floating-note{right:0;bottom:70px}
          .intro-grid,.lifestyle-grid,.security-grid{grid-template-columns:1fr;gap:30px}
          .intro-grid{gap:22px}
          .services-heading{display:block}
          .services-heading .section-description{margin-top:18px}
          .services-grid{grid-template-columns:1fr;gap:12px}
          .service-card{min-height:205px}
          .lifestyle-visual{order:2}
          .lifestyle-copy{order:1}
          .photo-frame{min-height:360px}
          .photo-placeholder{min-height:324px}
          .security-grid{gap:35px}
          .footer-main{flex-direction:column}
          .footer-links{gap:65px}
          .footer-bottom{flex-direction:column;gap:8px}
          .closing-section{padding:80px 0}
        }
        @media(max-width:380px){
          .hero-actions{align-items:flex-start;flex-direction:column;gap:17px}
          .hero-visual{transform:scale(.92);margin-inline:-15px}
          .footer-links{gap:35px}
        }
      `}</style>
    </main>
  );
}

