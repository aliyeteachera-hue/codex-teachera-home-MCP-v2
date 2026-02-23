import React from "react";
import "./teachera-home.css";
import { ASSET_URLS } from "./assets/teachera/asset-urls";

const navItems = ["Seviye Tespit", "Iletisime Gec"];

const faqItems = [
  {
    q: "Ogrenmek istedigim dili hic bilmiyorum. Egitimlerinize katilabilir miyim?",
    a: "Evet. Programlarimiz baslangic seviyesinden ileri seviyeye kadar kademeli olarak ilerler.",
  },
  {
    q: "Derslerde Turkce kullanilmiyorsa nasil anlayacagim?",
    a: "Egitmenlerimiz gorsel materyal, tekrarli pratik ve yonlendirilmis konusma teknikleri kullanir.",
  },
  {
    q: "Ucretsiz deneme seansi var mi?",
    a: "Evet. Ucretsiz deneme dersi icin formu doldurup size uygun saat secimi yapabilirsiniz.",
  },
];

export default function TeacheraHome() {
  return (
    <div className="teachera-page">
      <header className="site-header">
        <a href="#main-content" className="skip-link">
          Ana icerige gec
        </a>
        <div className="header-inner">
          <a href="#hero" className="logo-link" aria-label="Teachera ana sayfa">
            <img src={ASSET_URLS.logo} alt="Teachera logo" className="logo" />
          </a>
          <nav aria-label="Ana menu">
            <ul className="main-nav">
              {navItems.map((item) => (
                <li key={item}>
                  <a href="#main-content">{item}</a>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" className="login-btn">
            Giris Yap
          </button>
        </div>
      </header>

      <main id="main-content">
        <section id="hero" className="hero" aria-labelledby="hero-title">
          <img src={ASSET_URLS.hero} alt="" aria-hidden="true" className="hero-bg" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1 id="hero-title">Teachera ile Akici Konus</h1>
            <p>
              Profesyonel egitmenler ve ozellestirilmis metodolojimiz ile dil ogrenirken
              konusma pratigini merkeze alin.
            </p>
            <div className="hero-actions">
              <a className="pill primary" href="#contact">
                Ucretsiz Deneme Seansi
              </a>
              <a className="pill" href="#methodology">
                Methodology
              </a>
            </div>
          </div>
        </section>

        <section id="methodology" className="section methodology" aria-labelledby="methodology-title">
          <h2 id="methodology-title">METHODOLOGY</h2>
          <div className="methodology-layout">
            <article className="method-card">
              <img src={ASSET_URLS.methodologyLeft} alt="Methodology karti birinci gorsel" />
              <h3>Dusun, Konus, Gelis</h3>
              <p>Dili ceviri yapmadan kullanmak icin pratik odakli bir akis izlenir.</p>
            </article>
            <article className="method-card">
              <img src={ASSET_URLS.methodologyRight} alt="Methodology karti ikinci gorsel" />
              <h3>Gercek Iletisim</h3>
              <p>Senaryo tabanli egzersizlerle gunluk hayata uygun iletisim becerisi kazanilir.</p>
            </article>
          </div>
        </section>

        <section className="section kids" aria-labelledby="kids-title">
          <div className="kids-content">
            <h2 id="kids-title">teachera kids</h2>
            <p>Cocuklar icin eglenceli ve seviyeye uygun yabanci dil programlari.</p>
            <a href="#contact" className="pill primary">
              Programi Incele
            </a>
          </div>
          <img src={ASSET_URLS.pandaKids} alt="Teachera Kids karakterleri" className="kids-image" />
        </section>

        <section className="section testimonials" aria-labelledby="testimonials-title">
          <h2 id="testimonials-title">TESTIMONIALS</h2>
          <p>Ogrencilerimizin geri bildirimleri.</p>
          <img src={ASSET_URLS.testimonials} alt="Ogrenci yorumlarina ait gorsel kolaj" />
        </section>

        <section className="section faq" aria-labelledby="faq-title">
          <h2 id="faq-title">SIKCA SORULAN SORULAR</h2>
          <div className="faq-list">
            {faqItems.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer" aria-labelledby="contact-title">
        <div className="footer-grid">
          <section>
            <h2 id="contact-title">Iletisim</h2>
            <p>WP: +90 552 867 42 26</p>
            <p>sales@teachera.com.tr</p>
          </section>
          <section>
            <h3>Bulten</h3>
            <form className="newsletter-form">
              <label htmlFor="newsletter-email">E-posta</label>
              <input id="newsletter-email" name="email" type="email" autoComplete="email" required />
              <button type="submit" className="pill primary">
                Gonder
              </button>
            </form>
          </section>
        </div>
      </footer>
    </div>
  );
}
