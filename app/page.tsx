"use client";
import "./globals.css";
import { useState } from "react";
import styles from "./page.module.css";

type BillingType = "monthly" | "yearly";

type Plan = {
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  button: string;
  popular?: boolean;
  features: string[];
};

const CheckIcon = () => <span className={styles.check}>✓</span>;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [billing, setBilling] = useState<BillingType>("monthly");

  const plans: Plan[] = [
    {
      name: "Starter",
      description: "For individuals and small projects.",
      monthly: 0,
      yearly: 0,
      button: "Start for free",
      features: [
        "Up to 3 projects",
        "Basic analytics",
        "1 team member",
        "Email support",
      ],
    },
    {
      name: "Pro",
      description: "For growing teams that need more power.",
      monthly: 29,
      yearly: 23,
      button: "Start free trial",
      popular: true,
      features: [
        "Unlimited projects",
        "Advanced analytics",
        "Up to 10 team members",
        "Priority support",
        "Custom integrations",
      ],
    },
    {
      name: "Business",
      description: "For larger teams and organizations.",
      monthly: 79,
      yearly: 63,
      button: "Contact sales",
      features: [
        "Everything in Pro",
        "Unlimited team members",
        "Dedicated manager",
        "Custom reports",
        "SSO & advanced security",
      ],
    },
  ];

  return (
    <main>
      <header className={styles.header}>
        <a href="#home" className={styles.logo}>
          flow<span>base</span>
        </a>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>
            Pricing
          </a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>
            Reviews
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
          <a
            href="#pricing"
            className={styles.navButton}
            onClick={() => setMenuOpen(false)}
          >
            Start free
          </a>
        </nav>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroGlow} />

        <div className={styles.heroContent}>
          <div className={styles.badge}>✦ The smarter way to grow</div>

          <h1>
            Manage your work.
            <br />
            <span>Grow your business.</span>
          </h1>

          <p>
            Flowbase brings your projects, team, and insights together in one
            simple workspace built for fast-moving teams.
          </p>

          <div className={styles.heroButtons}>
            <a href="#pricing" className={styles.primaryButton}>
              Start for free <span>→</span>
            </a>

            <a href="#features" className={styles.secondaryButton}>
              See how it works <span>▶</span>
            </a>
          </div>

          <div className={styles.heroNote}>
            <div className={styles.avatarStack}>
              <span>R</span>
              <span>S</span>
              <span>A</span>
            </div>

            <p>
              <strong>2,000+</strong> teams already growing with Flowbase
            </p>
          </div>
        </div>

        <div className={styles.dashboardWrap}>
          <div className={styles.dashboard}>
            <aside className={styles.sidebar}>
              <div className={styles.sidebarLogo}>f.</div>

              <div className={styles.sideIcons}>
                <span className={styles.activeIcon}>⌂</span>
                <span>▣</span>
                <span>◴</span>
                <span>♧</span>
              </div>

              <span className={styles.sideBottom}>⚙</span>
            </aside>

            <div className={styles.dashboardMain}>
              <div className={styles.dashboardTop}>
                <div>
                  <p>Monday, October 24</p>
                  <h3>Good morning, Alex 👋</h3>
                </div>

                <div className={styles.dashboardActions}>
                  <button type="button">⌕</button>
                  <button type="button">◌</button>
                  <div className={styles.profile}>A</div>
                </div>
              </div>

              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <p>Total revenue</p>
                  <h3>$24,780</h3>
                  <span className={styles.up}>↑ 12.5%</span>
                </div>

                <div className={styles.statCard}>
                  <p>Active users</p>
                  <h3>8,549</h3>
                  <span className={styles.up}>↑ 8.2%</span>
                </div>

                <div className={styles.statCard}>
                  <p>Conversion rate</p>
                  <h3>3.68%</h3>
                  <span className={styles.down}>↓ 1.4%</span>
                </div>
              </div>

              <div className={styles.chartCard}>
                <div className={styles.chartHeader}>
                  <div>
                    <p>Overview</p>
                    <h3>Revenue analytics</h3>
                  </div>

                  <select defaultValue="30">
                    <option value="30">Last 30 days</option>
                    <option value="7">Last 7 days</option>
                  </select>
                </div>

                <div className={styles.chart}>
                  <div className={styles.chartLines}>
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>

                  <svg viewBox="0 0 600 220" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor="#7c3aed"
                          stopOpacity="0.32"
                        />
                        <stop
                          offset="100%"
                          stopColor="#7c3aed"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0,175 C35,165 50,130 82,143 C112,155 125,92 160,115 C190,136 205,95 237,102 C265,110 280,68 315,83 C350,98 360,48 395,65 C430,82 440,52 475,72 C510,91 525,25 560,45 C580,56 590,20 600,28 L600,220 L0,220 Z"
                      fill="url(#area)"
                    />

                    <path
                      d="M0,175 C35,165 50,130 82,143 C112,155 125,92 160,115 C190,136 205,95 237,102 C265,110 280,68 315,83 C350,98 360,48 395,65 C430,82 440,52 475,72 C510,91 525,25 560,45 C580,56 590,20 600,28"
                      fill="none"
                      stroke="#7c3aed"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.floatCard}>
            <div className={styles.floatIcon}>↗</div>
            <div>
              <p>Monthly growth</p>
              <h4>+24.8%</h4>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.logoSection}>
        <p>TRUSTED BY FAST-MOVING TEAMS AT</p>

        <div className={styles.companyLogos}>
          <span>vertex</span>
          <span>Layers</span>
          <span>circooles</span>
          <span>Catalog</span>
          <span>Quotient</span>
        </div>
      </section>

      <section className={styles.features} id="features">
        <div className={styles.sectionIntro}>
          <div className={styles.badge}>Everything you need</div>

          <h2>
            One platform. <span>Unlimited possibilities.</span>
          </h2>

          <p>
            Replace scattered tools and messy workflows with one workspace your
            entire team will love using.
          </p>
        </div>

        <div className={styles.featureGrid}>
          <article className={styles.featureCard}>
            <div className={styles.featureIcon}>▣</div>
            <h3>Smart project management</h3>
            <p>Plan, organize, and track every project without the chaos.</p>
            <a href="#pricing">Learn more →</a>
          </article>

          <article className={styles.featureCard}>
            <div className={styles.featureIcon}>◌</div>
            <h3>Real-time collaboration</h3>
            <p>Keep your team aligned with comments, tasks, and shared updates.</p>
            <a href="#pricing">Learn more →</a>
          </article>

          <article className={styles.featureCard}>
            <div className={styles.featureIcon}>↗</div>
            <h3>Actionable analytics</h3>
            <p>Turn data into clear decisions with easy-to-read reports.</p>
            <a href="#pricing">Learn more →</a>
          </article>
        </div>
      </section>

      <section className={styles.productivity}>
        <div className={styles.productivityText}>
          <div className={styles.badge}>Built for momentum</div>

          <h2>
            Spend less time managing work. <span>More time doing it.</span>
          </h2>

          <p>
            Flowbase gives your team a clear view of priorities, progress, and
            performance—without switching between ten different tools.
          </p>

          <ul>
            <li>
              <CheckIcon /> Keep every task in one place
            </li>
            <li>
              <CheckIcon /> Get instant visibility into progress
            </li>
            <li>
              <CheckIcon /> Make better decisions with live data
            </li>
          </ul>

          <a href="#pricing" className={styles.primaryButton}>
            Explore all features <span>→</span>
          </a>
        </div>

        <div className={styles.productivityVisual}>
          <div className={styles.taskWindow}>
            <div className={styles.windowTop}>
              <div className={styles.windowDots}>
                <span />
                <span />
                <span />
              </div>
              <p>Project overview</p>
            </div>

            <div className={styles.taskBody}>
              <div className={styles.taskColumn}>
                <h4>
                  To do <span>3</span>
                </h4>

                <div className={styles.task}>
                  <i />
                  <p>Research competitors</p>
                  <small>Today</small>
                </div>

                <div className={styles.task}>
                  <i />
                  <p>Update landing page</p>
                  <small>Tomorrow</small>
                </div>

                <div className={styles.task}>
                  <i />
                  <p>Plan Q4 campaign</p>
                  <small>Friday</small>
                </div>
              </div>

              <div className={styles.taskColumn}>
                <h4>
                  In progress <span>2</span>
                </h4>

                <div className={`${styles.task} ${styles.purpleTask}`}>
                  <i />
                  <p>Product design</p>
                  <small>75%</small>
                </div>

                <div className={styles.task}>
                  <i />
                  <p>Marketing assets</p>
                  <small>45%</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.pricing} id="pricing">
        <div className={styles.sectionIntro}>
          <div className={styles.badge}>Simple pricing</div>

          <h2>
            Start free. <span>Scale when you&apos;re ready.</span>
          </h2>

          <p>No hidden fees. Cancel anytime. Upgrade only when you need more.</p>

          <div className={styles.toggle}>
            <button
              type="button"
              className={billing === "monthly" ? styles.toggleActive : ""}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>

            <button
              type="button"
              className={billing === "yearly" ? styles.toggleActive : ""}
              onClick={() => setBilling("yearly")}
            >
              Yearly <small>Save 20%</small>
            </button>
          </div>
        </div>

        <div className={styles.pricingGrid}>
          {plans.map((plan) => {
            const price =
              billing === "monthly" ? plan.monthly : plan.yearly;

            return (
              <article
                key={plan.name}
                className={`${styles.priceCard} ${
                  plan.popular ? styles.popularCard : ""
                }`}
              >
                {plan.popular && (
                  <div className={styles.popularLabel}>Most popular</div>
                )}

                <h3>{plan.name}</h3>
                <p>{plan.description}</p>

                <div className={styles.price}>
                  <strong>${price}</strong>
                  <span>/month</span>
                </div>

                <a
                  href="#contact"
                  className={
                    plan.popular ? styles.primaryButton : styles.priceButton
                  }
                >
                  {plan.button}
                </a>

                <div className={styles.planFeatures}>
                  <p>What&apos;s included:</p>

                  {plan.features.map((feature) => (
                    <span key={feature}>
                      <CheckIcon /> {feature}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.testimonials} id="testimonials">
        <div className={styles.sectionIntro}>
          <div className={styles.badge}>Loved by teams</div>

          <h2>
            Don&apos;t just take <span>our word for it.</span>
          </h2>
        </div>

        <div className={styles.testimonialGrid}>
          <article className={styles.testimonial}>
            <div className={styles.stars}>★★★★★</div>
            <p>
              “Flowbase replaced three tools for us. Our team is faster,
              clearer, and much more organized.”
            </p>
            <div className={styles.person}>
              <div>SM</div>
              <span>
                <strong>Sarah Mitchell</strong>
                <small>Head of Product, Vertex</small>
              </span>
            </div>
          </article>

          <article className={styles.testimonial}>
            <div className={styles.stars}>★★★★★</div>
            <p>
              “The dashboard gives us exactly what we need without making
              reporting feel like a full-time job.”
            </p>
            <div className={styles.person}>
              <div>DK</div>
              <span>
                <strong>Daniel Kim</strong>
                <small>Founder, Layers</small>
              </span>
            </div>
          </article>

          <article className={styles.testimonial}>
            <div className={styles.stars}>★★★★★</div>
            <p>
              “Setup was incredibly simple. The whole team adopted it in a
              single week.”
            </p>
            <div className={styles.person}>
              <div>EM</div>
              <span>
                <strong>Emily Morgan</strong>
                <small>Operations, Catalog</small>
              </span>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.cta} id="contact">
        <div className={styles.ctaGlow} />

        <div className={styles.badge}>Start today</div>

        <h2>
          Ready to move your team <span>forward?</span>
        </h2>

        <p>Join thousands of teams building better, faster, together.</p>

        <div className={styles.heroButtons}>
          <a href="#pricing" className={styles.primaryButton}>
            Start for free <span>→</span>
          </a>

          <a
            href="mailto:hello@flowbase.com"
            className={styles.secondaryButton}
          >
            Talk to sales
          </a>
        </div>
      </section>

      <footer className={styles.footer}>
        <a href="#home" className={styles.logo}>
          flow<span>base</span>
        </a>

        <p>© 2026 Flowbase. Built for teams that move fast.</p>

        <div>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </main>
  );
}