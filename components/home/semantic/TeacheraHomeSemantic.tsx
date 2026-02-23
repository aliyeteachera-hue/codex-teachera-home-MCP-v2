import styles from "./TeacheraHomeSemantic.module.css";
import HomeSection1Semantic from "./HomeSection1Semantic";
import HomeSection2Semantic from "./HomeSection2Semantic";
import HomeSection3Semantic from "./HomeSection3Semantic";
import HomeSection4Semantic from "./HomeSection4Semantic";
import HomeSection5Semantic from "./HomeSection5Semantic";
import HomeSection6Semantic from "./HomeSection6Semantic";
import HomeSection7Semantic from "./HomeSection7Semantic";
import HomeSection8Semantic from "./HomeSection8Semantic";
import HomeSection9Semantic from "./HomeSection9Semantic";

export default function TeacheraHomeSemantic() {
  return (
    <main className={styles.page} aria-label="Teachera semantic homepage">
      <HomeSection1Semantic />
      <HomeSection2Semantic />
      <HomeSection3Semantic />
      <HomeSection4Semantic />
      <HomeSection5Semantic />
      <HomeSection6Semantic />
      <HomeSection7Semantic />
      <HomeSection8Semantic />
      <HomeSection9Semantic />
    </main>
  );
}
