import home8 from "../../../assets/teachera/images/home8.png";
import SectionFrame from "./SectionFrame";

export default function HomeSection8Semantic() {
  return (
    <SectionFrame
      id="home-8"
      image={home8}
      imageAlt="Frequently asked questions visual"
      title="Sıkça Sorulan Sorular"
      body="Eğitim süreçleri, seviye tespiti ve ders yapısı hakkında en çok sorulan sorulara hızlıca ulaşın."
      ctaLabel="Tümünü Gör"
      ctaHref="#home-9"
    />
  );
}
