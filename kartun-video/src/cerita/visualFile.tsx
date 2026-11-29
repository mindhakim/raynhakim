import React from "react";
import { Video } from "@remotion/media";
import { AbsoluteFill, Img, staticFile } from "remotion";
import type { VisualProps } from "./tipe";

/**
 * Pakai gambar atau klip (mis. hasil AI) sebagai visual adegan.
 * File ditaruh di public/, contoh: visual: gambar("adegan/subuh.png")
 * Gambar diam tetap terlihat hidup karena template menggerakkan kameranya.
 */
export const gambar = (src: string): React.FC<VisualProps> => {
  const VisualGambar: React.FC<VisualProps> = () => (
    <AbsoluteFill>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
  );
  return VisualGambar;
};

/** Klip video tanpa suara aslinya; panjang adegan tetap mengikuti narasi. */
export const klip = (src: string): React.FC<VisualProps> => {
  const VisualKlip: React.FC<VisualProps> = () => (
    <AbsoluteFill>
      <Video src={staticFile(src)} muted objectFit="cover" style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
  return VisualKlip;
};
