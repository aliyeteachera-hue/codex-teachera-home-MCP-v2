import home4 from "../../../assets/teachera/images/home4.png";
import SectionFrame from "./SectionFrame";

export default function HomeSection4Semantic() {
  return (
    <SectionFrame
      id="home-4"
      image={home4}
      imageAlt="Language tracks visual"
      title="Eğitimlerimiz"
      body="İngilizce ve İspanyolca başta olmak üzere farklı seviyelerde özel içerikler sunuyoruz."
      ctaLabel="Fiyatları Gör"
      ctaHref="#home-7"
    />
  );
}
