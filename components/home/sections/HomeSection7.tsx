import Image from "next/image";
import home7 from "../../../assets/teachera/images/home7.png";

export default function HomeSection7() {
  return (
    <section className="home-v2-section" aria-label="Teachera home section 7">
      <Image
        src={home7}
        alt="Teachera academy section"
        className="home-v2-image"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </section>
  );
}
