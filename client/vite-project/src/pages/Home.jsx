import { Link } from 'react-router-dom';

const IconMilk = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 2h8l1 4H7L8 2z" />
        <path d="M7 6c0 0-2 2-2 8s2 8 2 8h10s2-2 2-8-2-8-2-8" />
        <path d="M9 14c0-1.1.9-2 2-2h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2z" />
    </svg>
);

const IconChart = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" />
    </svg>
);

const IconShield = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);

const IconTruck = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" /><path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
);

const IconLeaf = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
);

const features = [
    {
        icon: <IconMilk />,
        title: 'Product Management',
        description: 'Track dairy products, inventory levels, and pricing all in one place. Never lose sight of what you have in stock.',
        accent: '#0F6E56',
        bg: '#E1F5EE',
    },
    {
        icon: <IconChart />,
        title: 'Live Dashboard',
        description: 'Monitor farm performance at a glance. Revenue, orders, and key metrics updated in real time.',
        accent: '#185FA5',
        bg: '#E6F1FB',
    },
    {
        icon: <IconTruck />,
        title: 'Order Tracking',
        description: 'Manage customer orders from placement to delivery. Stay on top of every transaction effortlessly.',
        accent: '#854F0B',
        bg: '#FAEEDA',
    },
    {
        icon: <IconShield />,
        title: 'Role-Based Access',
        description: 'Admin and staff roles with protected routes. Your data stays secure and access stays controlled.',
        accent: '#533AB7',
        bg: '#EEEDFE',
    },
];

const stats = [
    { value: '100%', label: 'Paperless operations' },
    { value: 'Real-time', label: 'Inventory updates' },
    { value: 'Role-based', label: 'Access control' },
    { value: 'Open source', label: 'Built for farmers' },
];

const Home = () => {
    return (
        <div className="home-page">

            {/* ── Top nav ── */}
            <header className="home-nav">
                <div className="home-nav-brand">
                    <span className="home-nav-leaf"><IconLeaf /></span>
                    <span className="home-nav-name">FarmDesk</span>
                </div>
                <div className="home-nav-actions">
                    <Link to="/login" className="home-btn-ghost">Sign in</Link>
                    <Link to="/register" className="home-btn-primary">Get started</Link>
                </div>
            </header>

            {/* ── Hero ── */}
            <section className="home-hero">
                <div className="home-hero-eyebrow">
                    <span className="home-hero-badge">🌿 Dairy Farm Management</span>
                </div>
                <h1 className="home-hero-title">
                    Run your dairy farm<br />
                    <span className="home-hero-accent">without the paperwork</span>
                </h1>
                <p className="home-hero-sub">
                    FarmDesk brings your products, orders, and team into one clean dashboard.
                    Built for small to mid-size dairy operations that are ready to go digital.
                </p>
                <div className="home-hero-cta">
                    <Link to="/register" className="home-btn-primary home-btn-lg">Start for free</Link>
                    <Link to="/login" className="home-btn-ghost home-btn-lg">Already have an account →</Link>
                </div>

                {/* Stat strip */}
                <div className="home-stats">
                    {stats.map((s) => (
                        <div key={s.label} className="home-stat">
                            <span className="home-stat-value">{s.value}</span>
                            <span className="home-stat-label">{s.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Features ── */}
            <section className="home-features">
                <p className="home-section-eyebrow">What's inside</p>
                <h2 className="home-section-title">Everything a dairy farm needs</h2>
                <div className="home-features-grid">
                    {features.map((f) => (
                        <div key={f.title} className="home-feature-card">
                            <div className="home-feature-icon" style={{ background: f.bg, color: f.accent }}>
                                {f.icon}
                            </div>
                            <h3 className="home-feature-title">{f.title}</h3>
                            <p className="home-feature-desc">{f.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CTA banner ── */}
            <section className="home-cta-banner">
                <h2 className="home-cta-title">Ready to modernise your farm?</h2>
                <p className="home-cta-sub">Create your account in under a minute. No credit card required.</p>
                <Link to="/register" className="home-btn-primary home-btn-lg">Create free account</Link>
            </section>

            {/* ── Footer ── */}
            <footer className="home-footer">
                <span className="home-nav-leaf" style={{ opacity: 0.5 }}><IconLeaf /></span>
                <span>FarmDesk — Dairy Management System</span>
                <span style={{ color: 'var(--color-text-tertiary, #999)' }}>Built with ♥ for farmers</span>
            </footer>

            <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .home-page {
          min-height: 100vh;
          font-family: system-ui, -apple-system, sans-serif;
          color: #1a1a1a;
          background: #fafaf8;
        }

        /* NAV */
        .home-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 40px;
          background: #fff;
          border-bottom: 1px solid #ebebeb;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .home-nav-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 18px;
          font-weight: 600;
          color: #0F6E56;
        }
        .home-nav-leaf { display: flex; align-items: center; }
        .home-nav-name { letter-spacing: -0.3px; }
        .home-nav-actions { display: flex; align-items: center; gap: 12px; }

        /* BUTTONS */
        .home-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 20px;
          background: #0F6E56;
          color: #fff;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: background 0.15s;
        }
        .home-btn-primary:hover { background: #085041; }
        .home-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 20px;
          background: transparent;
          color: #444;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          border: 1px solid #ddd;
          cursor: pointer;
          transition: border-color 0.15s, background 0.15s;
        }
        .home-btn-ghost:hover { border-color: #aaa; background: #f5f5f5; }
        .home-btn-lg { padding: 13px 28px; font-size: 15px; }

        /* HERO */
        .home-hero {
          max-width: 760px;
          margin: 0 auto;
          padding: 80px 24px 64px;
          text-align: center;
        }
        .home-hero-eyebrow { margin-bottom: 20px; }
        .home-hero-badge {
          display: inline-block;
          padding: 5px 14px;
          background: #E1F5EE;
          color: #0F6E56;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
        }
        .home-hero-title {
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 700;
          letter-spacing: -1.5px;
          line-height: 1.1;
          color: #111;
          margin-bottom: 20px;
        }
        .home-hero-accent { color: #0F6E56; }
        .home-hero-sub {
          font-size: 18px;
          color: #555;
          line-height: 1.65;
          max-width: 580px;
          margin: 0 auto 36px;
        }
        .home-hero-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 56px;
        }

        /* STATS */
        .home-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: #ebebeb;
          border: 1px solid #ebebeb;
          border-radius: 12px;
          overflow: hidden;
          max-width: 680px;
          margin: 0 auto;
        }
        .home-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 20px 16px;
          background: #fff;
        }
        .home-stat-value {
          font-size: 17px;
          font-weight: 700;
          color: #0F6E56;
          letter-spacing: -0.3px;
        }
        .home-stat-label {
          font-size: 12px;
          color: #888;
          text-align: center;
        }

        /* FEATURES */
        .home-features {
          max-width: 960px;
          margin: 0 auto;
          padding: 72px 24px;
          text-align: center;
        }
        .home-section-eyebrow {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: #0F6E56;
          margin-bottom: 10px;
        }
        .home-section-title {
          font-size: clamp(26px, 3.5vw, 36px);
          font-weight: 700;
          letter-spacing: -0.8px;
          color: #111;
          margin-bottom: 48px;
        }
        .home-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 20px;
          text-align: left;
        }
        .home-feature-card {
          background: #fff;
          border: 1px solid #ebebeb;
          border-radius: 14px;
          padding: 28px 24px;
          transition: box-shadow 0.2s;
        }
        .home-feature-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.07); }
        .home-feature-icon {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }
        .home-feature-title {
          font-size: 16px;
          font-weight: 600;
          color: #111;
          margin-bottom: 10px;
          letter-spacing: -0.2px;
        }
        .home-feature-desc {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
        }

        /* CTA BANNER */
        .home-cta-banner {
          background: #0F6E56;
          margin: 0 24px 48px;
          border-radius: 20px;
          max-width: 912px;
          margin-left: auto;
          margin-right: auto;
          padding: 56px 40px;
          text-align: center;
          margin-bottom: 0;
        }
        .home-cta-title {
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.6px;
          margin-bottom: 12px;
        }
        .home-cta-sub {
          font-size: 16px;
          color: rgba(255,255,255,0.75);
          margin-bottom: 32px;
        }
        .home-cta-banner .home-btn-primary {
          background: #fff;
          color: #0F6E56;
        }
        .home-cta-banner .home-btn-primary:hover { background: #E1F5EE; }

        /* FOOTER */
        .home-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 32px 24px;
          font-size: 13px;
          color: #999;
          border-top: 1px solid #ebebeb;
          margin-top: 48px;
          flex-wrap: wrap;
        }

        /* RESPONSIVE */
        @media (max-width: 600px) {
          .home-nav { padding: 14px 20px; }
          .home-hero { padding: 48px 20px 40px; }
          .home-stats { grid-template-columns: repeat(2, 1fr); }
          .home-cta-banner { margin: 0 16px; padding: 40px 24px; }
          .home-features { padding: 48px 16px; }
        }
      `}</style>
        </div>
    );
};

export default Home;