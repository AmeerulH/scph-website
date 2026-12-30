"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ScphImage } from "./scph-image";
import {
  DEFAULT_SCPH_HOME_TEAM_PHOTO,
  type ScphHomeHeroPhoto,
} from "@/sanity/scph-home-resolvers";
import styles from "./scph-home.module.css";

export function ScphHomePhotoSlideshow({
  photos,
}: {
  photos: ScphHomeHeroPhoto[];
}) {
  const [index, setIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<string[]>([]);
  const current = photos[index] ?? photos[0] ?? DEFAULT_SCPH_HOME_TEAM_PHOTO;
  const photo = failedPhotos.includes(current.id) ? DEFAULT_SCPH_HOME_TEAM_PHOTO : current;
  const multiple = photos.length > 1;

  function move(direction: number) {
    setIndex((previous) => (previous + direction + photos.length) % photos.length);
  }

  return (
    <figure
      className="min-w-0"
      aria-label={multiple ? "Centre photos" : undefined}
    >
      <div className={styles.photoFrame}>
        <ScphImage
          key={photo.id}
          src={photo.src}
          alt={photo.alt}
          blurDataURL={photo.preview}
          fill
          preload={index === 0}
          loading={index === 0 ? undefined : "eager"}
          sizes="(max-width: 768px) 88vw, (max-width: 1528px) 44vw, 660px"
          className="object-contain"
          onError={photo !== DEFAULT_SCPH_HOME_TEAM_PHOTO
            ? () => setFailedPhotos((failed) => [...failed, current.id])
            : undefined}
        />
      </div>
      {(multiple || photo.credit) && (
        <figcaption className={styles.photoCaption}>
          <div className={styles.photoCredits}>
            {photos.map((item) => item.credit && (
              <span
                key={item.id}
                className={item.id === photo.id ? undefined : "invisible"}
              >
                {item.credit}
              </span>
            ))}
          </div>
          {multiple && (
            <div className={styles.controls}>
              <button type="button" className={styles.control} aria-label="Previous photo" onClick={() => move(-1)}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span role="status" className={styles.count}>
                <span className="sr-only">Photo </span>{index + 1} of {photos.length}
                <span className="sr-only">: {photo.alt}</span>
              </span>
              <button type="button" className={styles.control} aria-label="Next photo" onClick={() => move(1)}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          )}
        </figcaption>
      )}
    </figure>
  );
}
