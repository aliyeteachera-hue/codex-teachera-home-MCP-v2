import Image from "next/image";
import home4 from "../../../assets/teachera/images/home4.png";

export default function HomeSection4() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 4">
      <Image
        src={home4}
        alt="Teachera training offerings section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </section>
  );
}
