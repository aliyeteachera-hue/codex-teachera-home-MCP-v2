import home5 from "../../../assets/teachera/images/home5.png";
import SectionFrame from "./SectionFrame";

export default function HomeSection5Semantic() {
  return (
    <SectionFrame
      id="home-5"
      image={home5}
      imageAlt="Teachera kids visual"
      title="Teachera Kids"
      subtitle="7-12 yaş için dil eğitimi"
      body="Konuşarak ve yaşayarak öğrenmeye dayalı çocuk programlarımız ile güçlü bir dil temeli oluşturun."
      ctaLabel="Fiyatları Gör"
      ctaHref="#home-6"
    />
  );
}
