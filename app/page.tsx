"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import UploadArea from "@/components/UploadArea";
import PreviewCard from "@/components/PreviewCard";
import ConvertButton from "@/components/ConvertButton";
import Loader from "@/components/Loader";
import { convertToSticker } from "@/lib/ffmpeg";
import styles from "./page.module.css";

type Stage = "idle" | "preview" | "converting" | "done" | "error";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [previewUrl, resultUrl]);

  function handleFile(f: File) {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setResultUrl(null);
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
    setStage("preview");
    setErrorMsg("");
  }

  async function handleConvert() {
    if (!file) return;
    setStage("converting");
    try {
      const url = await convertToSticker(file);
      setResultUrl(url);
      setStage("done");
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : "Erro ao converter.");
      setStage("error");
    }
  }

  function handleReset() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(null);
    setPreviewUrl(null);
    setResultUrl(null);
    setStage("idle");
    setErrorMsg("");
  }

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        {stage === "idle" && <UploadArea onFile={handleFile} />}

        {(stage === "preview" || stage === "done" || stage === "error") && file && previewUrl && (
          <>
            <PreviewCard
              file={file}
              previewUrl={previewUrl}
              resultUrl={resultUrl}
              onReset={handleReset}
            />
            {stage === "preview" && (
              <ConvertButton onClick={handleConvert} />
            )}
            {stage === "error" && (
              <p className={styles.error}>{errorMsg}</p>
            )}
            {stage === "done" && resultUrl && (
              <a
                href={resultUrl}
                download="figurinha.webp"
                className={styles.download}
              >
                Baixar figurinha
              </a>
            )}
          </>
        )}

        {stage === "converting" && <Loader />}
      </main>
    </div>
  );
}
