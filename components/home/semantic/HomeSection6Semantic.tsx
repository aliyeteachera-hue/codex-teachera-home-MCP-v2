import home6 from "../../../assets/teachera/images/home6.png";
import SectionFrame from "./SectionFrame";

export default function HomeSection6Semantic() {
  return (
    <SectionFrame
      id="home-6"
      image={home6}
      imageAlt="Testimonials visual"
      title="Testimonials"
      body="Öğrencilerimizin ve velilerimizin samimi geri bildirimleriyle eğitim kalitemizi yakından inceleyin."
      ctaLabel="Görüşleri İncele"
      ctaHref="#home-8"
    />
  );
}
