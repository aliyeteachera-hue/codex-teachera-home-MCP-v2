import Image from "next/image";
import home2 from "../../../assets/teachera/images/home2.png";

export default function HomeSection2() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 2">
      <Image
        src={home2}
        alt="Teachera methodology section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </section>
  );
}
