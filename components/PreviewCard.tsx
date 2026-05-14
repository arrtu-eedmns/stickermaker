"use client";

import styles from "./PreviewCard.module.css";

interface Props {
  file: File;
  previewUrl: string;
  resultUrl: string | null;
  onReset: () => void;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function PreviewCard({ file, previewUrl, resultUrl, onReset }: Props) {
  const isVideo = file.type === "video/mp4";

  return (
    <div className={styles.card}>
      <div className={styles.panels}>
        <div className={styles.panel}>
          <p className={styles.label}>Original</p>
          <div className={styles.preview}>
            {isVideo ? (
              <video src={previewUrl} muted autoPlay loop playsInline className={styles.media} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt="Original" className={styles.media} />
            )}
          </div>
          <p className={styles.meta}>{formatSize(file.size)}</p>
        </div>

        {resultUrl && (
          <>
            <div className={styles.arrow}>→</div>
            <div className={styles.panel}>
              <p className={styles.label}>Figurinha</p>
              <div className={styles.preview}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resultUrl} alt="Figurinha" className={styles.media} />
              </div>
              <p className={styles.meta}>512 × 512 · WEBP</p>
            </div>
          </>
        )}
      </div>

      <div className={styles.footer}>
        <p className={styles.filename}>{file.name}</p>
        <button onClick={onReset} className={styles.reset}>
          Trocar arquivo
        </button>
      </div>
    </div>
  );
}
