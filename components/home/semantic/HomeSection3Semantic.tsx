import home3 from "../../../assets/teachera/images/home3.png";
import SectionFrame from "./SectionFrame";

export default function HomeSection3Semantic() {
  return (
    <SectionFrame
      id="home-3"
      image={home3}
      imageAlt="Online and face to face education visual"
      title="Eğitim Modelleri"
      subtitle="Online ve yüz yüze seçenekler"
      body="Teachera, yüz yüze ve online eğitimde aynı kaliteyi ve etkiyi sunar."
      ctaLabel="Planları Gör"
      ctaHref="#home-4"
    />
  );
}
