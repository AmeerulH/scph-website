import Image, { type ImageProps } from "next/image";
import { scphImagePreviews } from "@/data/scph-image-previews";

type ScphImageProps = Omit<ImageProps, "placeholder" | "blurDataURL"> & {
  blurDataURL?: string | null;
};

/** Callers supply intrinsic dimensions or a reserved frame when using fill. */
export function ScphImage({ src, alt, blurDataURL, ...props }: ScphImageProps) {
  const cmsPreview =
    blurDataURL && /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(blurDataURL)
      ? blurDataURL
      : undefined;
  const preview = cmsPreview ?? (typeof src === "string" ? scphImagePreviews[src] : undefined);

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      placeholder={preview ? "blur" : undefined}
      blurDataURL={preview}
    />
  );
}
