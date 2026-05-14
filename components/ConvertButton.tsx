import styles from "./ConvertButton.module.css";

interface Props {
  onClick: () => void;
}

export default function ConvertButton({ onClick }: Props) {
  return (
    <button className={styles.btn} onClick={onClick}>
      Converter para figurinha
    </button>
  );
}
