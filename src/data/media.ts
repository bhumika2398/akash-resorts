import manifest from "./media.generated.json";

export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  blur: string;
  alt: string;
}

export type MediaId = keyof typeof manifest;

export const media = (id: MediaId): MediaAsset => manifest[id];
