import Image from "next/image";
import home1 from "../../../assets/teachera/images/home1.png";

export default function HomeSection1() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 1">
      <Image
        src={home1}
        alt="Teachera homepage hero section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
        priority
      />
    </section>
  );
}
