import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <span className={styles.logo}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect width="18" height="18" rx="4" fill="#37352f" />
            <text x="4" y="13" fontSize="11" fill="white" fontFamily="sans-serif">✦</text>
          </svg>
          StickerMaker
        </span>
        <span className={styles.badge}>WhatsApp</span>
      </div>
    </header>
  );
}
