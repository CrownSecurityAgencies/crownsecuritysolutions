import styles from "./ProofStrip.module.scss";

const PROOF_POINTS = [
  "Established 1997",
  "PSARA licensed",
  "24×7 Control Room, Thane",
  "Police-verified guards",
];

// Trust strip directly under the homepage hero.
export default function ProofStrip() {
  return (
    <section className={styles.strip} aria-label="Why clients trust Crown">
      <ul className={styles.list}>
        {PROOF_POINTS.map((point) => (
          <li key={point} className={styles.item}>
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}
