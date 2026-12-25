import Image from "next/image";
import ServiceExplorer from "@/components/ServiceExplorer";
import SiteChrome from "@/components/SiteChrome";
import Icon from "@/components/Icon";
import HouseExperience from "@/components/home/HouseExperience";
import InView, { Unveil } from "@/components/motion/InView";
import { houseCopy } from "@/components/home/copy";
import { CATEGORIES, getServices, loc } from "@/lib/store";
import { getLang } from "@/lib/prefs";
import { DICT, EMAIL, fmt, PHONE, PHONE_HREF } from "@/lib/i18n";

export const dynamic = "force-dynamic";

const STEP_ICONS = ["chat", "quote", "woodwork"];
const GALLERY = [
  { src: "cabin-wide", cls: "g-wide" },
  { src: "interior", cls: "" },
  { src: "porch-front", cls: "" },
  { src: "cabin-side", cls: "" },
  { src: "cabin-rear", cls: "" },
];

export default async function Home() {
  const lang = getLang();
  const t = DICT[lang];
  const services = await getServices();
  const cards = services.map((s) => ({
    slug: s.slug,
    category: s.category,
    title: loc(s.title, lang),
    description: loc(s.description, lang),
  }));
  const categories = CATEGORIES.map((c) => ({ id: c.id, label: loc(c.label, lang) }));

  return (
    <SiteChrome>
      <HouseExperience copy={houseCopy(lang)} phone={PHONE} phoneHref={PHONE_HREF} />

      <section id="services" className="section shell">
        <InView className="section-head center">
          <h2>{t.services.h2}</h2>
          <p className="muted lead">{t.services.sub}</p>
        </InView>
        <ServiceExplorer services={cards} categories={categories} />
      </section>

      <section id="how" className="section band">
        <div className="shell">
          <InView className="section-head">
            <p className="kicker">{t.how.kicker}</p>
            <h2>{t.how.h2}</h2>
          </InView>
          <ol className="steps">
            {t.how.steps.map(([title, text], i) => (
              <li key={i}>
                <InView className="card step-card" delay={i * 0.1}>
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="step-icon"><Icon name={STEP_ICONS[i]} size={92} stroke={0.9} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </InView>
                {i < t.how.steps.length - 1 && <span className="step-next"><Icon name="chevron" size={20} /></span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="section shell">
        <InView className="card feature">
          <div>
            <p className="kicker">{t.about.kicker}</p>
            <h2>{t.about.h2}</h2>
            <p className="muted lead">{t.about.body}</p>
            <ul className="ticks">
              {t.hero.ticks.map((tick) => (
                <li key={tick}><span className="tick"><Icon name="check" size={13} /></span>{fmt(tick, { n: services.length })}</li>
              ))}
            </ul>
          </div>
          <div className="feature-photo">
            <Image src="/projects/porch-angle.jpg" alt={t.about.photoAlt} fill sizes="(max-width: 960px) 100vw, 50vw" />
            <div className="photo-badge"><strong>12+</strong><span>{t.about.badge}</span></div>
          </div>
        </InView>

        <div className="gallery">
          {GALLERY.map((g, i) => (
            <Unveil key={g.src} className={`g-item ${g.cls}`} delay={(i % 3) * 0.08}>
              <Image src={`/projects/${g.src}.jpg`} alt="" fill sizes={g.cls ? "(max-width: 1160px) 100vw, 780px" : "(max-width: 960px) 50vw, 380px"} />
            </Unveil>
          ))}
        </div>
      </section>

      <section id="contact" className="section quote-section">
        <Image className="quote-bg" src="/projects/porch-front.jpg" alt="" fill sizes="100vw" />
        <div className="shell book-cta">
          <InView>
            <h2>{t.book.h2}</h2>
            <p className="muted lead">{t.book.sub}</p>
            <a className="button button-primary" href="/book">{t.book.open_cal}</a>
          </InView>
          <InView className="card contact-card" delay={0.1}>
            <div className="contact-list">
              <a href={PHONE_HREF}><span className="cat-icon small"><Icon name="phone" /></span><span><small>{t.quote.phone}</small>{PHONE}</span></a>
              <a href={`mailto:${EMAIL}`}><span className="cat-icon small"><Icon name="mail" /></span><span><small>{t.quote.email}</small>{EMAIL}</span></a>
              <div><span className="cat-icon small"><Icon name="pin" /></span><span><small>{t.quote.based}</small>{t.quote.address}</span></div>
            </div>
          </InView>
        </div>
      </section>
    </SiteChrome>
  );
}
