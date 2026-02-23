import Image from "next/image";
import home9 from "../../../assets/teachera/images/home9.png";

export default function HomeSection9() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 9">
      <Image
        src={home9}
        alt="Teachera footer section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </section>
  );
}
