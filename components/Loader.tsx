import styles from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={styles.wrap} role="status" aria-label="Convertendo...">
      <div className={styles.spinner} />
      <p className={styles.text}>Convertendo…</p>
    </div>
  );
}
