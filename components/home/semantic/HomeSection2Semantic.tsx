import home2 from "../../../assets/teachera/images/home2.png";
import SectionFrame from "./SectionFrame";

export default function HomeSection2Semantic() {
  return (
    <SectionFrame
      id="home-2"
      image={home2}
      imageAlt="Teachera methodology visual"
      title="Methodology"
      body="Öğrendiğimiz dilde düşünmeyi hedefleyen yaklaşım ile anlama ve konuşma becerilerini hızlandırıyoruz."
      ctaLabel="İçeriğini Gör"
      ctaHref="#home-3"
    />
  );
}
