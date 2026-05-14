import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

let ffmpeg: FFmpeg | null = null;

async function getFFmpeg(): Promise<FFmpeg> {
  if (ffmpeg) return ffmpeg;

  ffmpeg = new FFmpeg();

  const baseURL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";

  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
  });

  return ffmpeg;
}

export async function convertToSticker(file: File): Promise<string> {
  const ff = await getFFmpeg();

  const ext = file.type === "video/mp4" ? "mp4" : file.type === "image/gif" ? "gif" : "img";
  const inputName = `input.${ext === "img" ? file.name.split(".").pop() : ext}`;
  const outputName = "sticker.webp";

  await ff.writeFile(inputName, await fetchFile(file));

  if (file.type === "video/mp4") {
    // MP4: pega os primeiros 3 segundos, converte para webp animado 512x512
    await ff.exec([
      "-i", inputName,
      "-t", "3",
      "-vf", "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000,fps=15",
      "-loop", "0",
      "-compression_level", "6",
      "-quality", "75",
      "-preset", "default",
      outputName,
    ]);
  } else if (file.type === "image/gif") {
    // GIF animado → WEBP animado
    await ff.exec([
      "-i", inputName,
      "-vf", "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000",
      "-loop", "0",
      "-compression_level", "6",
      "-quality", "75",
      outputName,
    ]);
  } else {
    // PNG / JPG → WEBP estático
    await ff.exec([
      "-i", inputName,
      "-vf", "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000",
      "-compression_level", "6",
      "-quality", "80",
      outputName,
    ]);
  }

  const data = await ff.readFile(outputName);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw: Uint8Array = data as any;
  // Copy into a plain ArrayBuffer (compatible with SharedArrayBuffer variant)
  const copy = new Uint8Array(raw.byteLength);
  copy.set(raw);
  const blob = new Blob([copy], { type: "image/webp" });

  // cleanup
  await ff.deleteFile(inputName).catch(() => {});
  await ff.deleteFile(outputName).catch(() => {});

  return URL.createObjectURL(blob);
}
