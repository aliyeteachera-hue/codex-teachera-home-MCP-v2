import Image from "next/image";
import home3 from "../../../assets/teachera/images/home3.png";

export default function HomeSection3() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 3">
      <Image
        src={home3}
        alt="Teachera program cards section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </section>
  );
}
