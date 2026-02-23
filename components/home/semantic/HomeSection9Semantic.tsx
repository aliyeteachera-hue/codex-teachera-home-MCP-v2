import home9 from "../../../assets/teachera/images/home9.png";
import SectionFrame from "./SectionFrame";

export default function HomeSection9Semantic() {
  return (
    <SectionFrame
      id="home-9"
      image={home9}
      imageAlt="Teachera contact and footer visual"
      title="İletişim"
      subtitle="Teachera Dil Okulu"
      body="Kule Plaza Kat 26 Selçuklu/Konya adresimiz ve iletişim kanallarımız üzerinden bize ulaşabilirsiniz."
      ctaLabel="İletişime Geç"
      ctaHref="#home-1"
    />
  );
}
