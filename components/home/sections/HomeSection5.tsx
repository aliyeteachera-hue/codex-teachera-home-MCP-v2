import Image from "next/image";
import home5 from "../../../assets/teachera/images/home5.png";

export default function HomeSection5() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 5">
      <Image
        src={home5}
        alt="Teachera kids section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </section>
  );
}
