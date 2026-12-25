import Nav from "./Nav";
import ChatBot from "./ChatBot";
import InstallPrompt from "./InstallPrompt";
import TabBar from "./TabBar";
import { LogoLockup } from "./Logo";
import { CATEGORIES, getServices, loc } from "@/lib/store";
import { getLang } from "@/lib/prefs";
import { DICT, EMAIL, PHONE, PHONE_HREF } from "@/lib/i18n";

/** Header, footer, chat and app tab bar shared by every public page. */
export default async function SiteChrome({ children }: { children: React.ReactNode }) {
  const lang = getLang();
  const t = DICT[lang];
  const titles = (await getServices()).map((s) => loc(s.title, lang));

  return (
    <main>
      <Nav />
      {children}
      <footer>
        <div className="shell footer-cols">
          <nav aria-label={t.footer.explore}>
            <h2>{t.footer.explore}</h2>
            <a href="/#services">{t.nav.services}</a>
            <a href="/#how">{t.nav.how}</a>
            <a href="/#about">{t.nav.about}</a>
            <a href="/book">{t.nav.quote}</a>
          </nav>
          <nav aria-label={t.nav.services}>
            <h2>{t.nav.services}</h2>
            {CATEGORIES.map((c) => <a key={c.id} href={`/#cat-${c.id}`}>{loc(c.label, lang)}</a>)}
          </nav>
          <div>
            <h2>{t.footer.contact}</h2>
            <a href={PHONE_HREF}>{PHONE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <p>{t.quote.address}</p>
          </div>
        </div>
        <div className="shell footer-content">
          <LogoLockup />
          <p>© {new Date().getFullYear()} Paul&apos;s Home Repair · {t.footer.location}</p>
          <a href="https://daniel70.netlify.app" target="_blank" rel="noopener noreferrer" className="footer-credit">Powered by Daniel Knight</a>
        </div>
      </footer>
      <ChatBot serviceTitles={titles} />
      <InstallPrompt />
      <TabBar />
    </main>
  );
}
