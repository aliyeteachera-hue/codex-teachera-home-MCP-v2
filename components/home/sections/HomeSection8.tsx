import Image from "next/image";
import home8 from "../../../assets/teachera/images/home8.png";

export default function HomeSection8() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 8">
      <Image
        src={home8}
        alt="Teachera FAQ section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </section>
  );
}
