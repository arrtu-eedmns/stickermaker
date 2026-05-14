"use client";

import { useRef, useState, DragEvent } from "react";
import styles from "./UploadArea.module.css";

const ACCEPTED = ["image/png", "image/jpeg", "image/gif", "video/mp4"];
const ACCEPTED_EXT = ".png,.jpg,.jpeg,.gif,.mp4";

interface Props {
  onFile: (file: File) => void;
}

export default function UploadArea({ onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [err, setErr] = useState("");

  function validate(f: File) {
    if (!ACCEPTED.includes(f.type)) {
      setErr("Formato não suportado. Use PNG, JPG, GIF ou MP4.");
      return false;
    }
    if (f.size > 50 * 1024 * 1024) {
      setErr("Arquivo muito grande. Máximo 50 MB.");
      return false;
    }
    return true;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setErr("");
    if (validate(f)) onFile(f);
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (!f) return;
    setErr("");
    if (validate(f)) onFile(f);
  }

  return (
    <div
      className={`${styles.zone} ${dragging ? styles.dragging : ""}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
      aria-label="Área de upload"
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXT}
        onChange={handleChange}
        className={styles.input}
        aria-hidden="true"
      />
      <div className={styles.icon}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </div>
      <p className={styles.title}>Solte aqui ou clique para escolher</p>
      <p className={styles.sub}>PNG · JPG · GIF · MP4 · até 50 MB</p>
      {err && <p className={styles.err}>{err}</p>}
    </div>
  );
}
