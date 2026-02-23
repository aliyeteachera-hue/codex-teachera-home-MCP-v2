import Image from "next/image";
import home6 from "../../../assets/teachera/images/home6.png";

export default function HomeSection6() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 6">
      <Image
        src={home6}
        alt="Teachera testimonials section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </section>
  );
}
