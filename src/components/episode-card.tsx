"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ComicEpisode } from "@/lib/comics";
import styles from "@/app/page.module.css";

type ViewerImage = {
  src: string;
  alt: string;
  label: string;
};

export function EpisodeCard({
  seasonId,
  episode,
}: {
  seasonId: string;
  episode: ComicEpisode;
}) {
  const cover = episode.images[0];
  const displayImages = cover ? [cover] : [];
  const [viewer, setViewer] = useState<ViewerImage | null>(null);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setViewer(null);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <article className={styles.episodeCard}>
      <header className={styles.episodeHeader}>
        <div className={styles.episodeTag}>{episode.name}</div>
        <span className={styles.meta}>{episode.images.length} 页</span>
      </header>

      <div className={styles.gallery}>
        {displayImages.map((image) => {
          const alt = `${seasonId} ${episode.name} 封面`;
          return (
            <button
              key={image.fileName}
              type="button"
              className={styles.panelButton}
              onClick={() =>
                setViewer({
                  src: image.src,
                  alt,
                  label: "封面",
                })
              }
            >
              <figure className={styles.panel}>
                <img src={image.src} alt={alt} loading="lazy" />
                <figcaption>封面</figcaption>
              </figure>
            </button>
          );
        })}
      </div>

      <div className={styles.cardActions}>
        <Link
          href={`/read/${encodeURIComponent(seasonId)}/${encodeURIComponent(episode.name)}`}
          className={styles.detailLink}
        >
          进入详情页
        </Link>
      </div>

      {viewer && (
        <div
          className={styles.viewer}
          role="dialog"
          aria-modal="true"
          onClick={() => setViewer(null)}
        >
          <div className={styles.viewerBody} onClick={(event) => event.stopPropagation()}>
            <img className={styles.viewerImage} src={viewer.src} alt={viewer.alt} />
            <div className={styles.viewerMeta}>
              <span>{viewer.label}</span>
              <button className={styles.closeButton} onClick={() => setViewer(null)}>
                关闭 Esc
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
