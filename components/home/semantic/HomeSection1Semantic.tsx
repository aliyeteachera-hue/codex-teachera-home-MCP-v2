import home1 from "../../../assets/teachera/images/home1.png";
import SectionFrame from "./SectionFrame";

export default function HomeSection1Semantic() {
  return (
    <SectionFrame
      id="home-1"
      image={home1}
      imageAlt="Teachera hero visual"
      title="Teachera"
      subtitle="Konuşmaya odaklı dil eğitimi"
      body="Profesyonel eğitmenler ve özelleştirilmiş metodolojimiz ile konuşarak öğrenin."
      ctaLabel="Ücretsiz Deneme Seansı"
      ctaHref="#home-8"
    />
  );
}
