"use client";

/* eslint-disable @next/next/no-img-element */

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ComicEpisode } from "@/lib/comics";
import styles from "./page.module.css";

type ViewerProps = {
  seasonId: string;
  episode: ComicEpisode;
  prevHref?: string;
  nextHref?: string;
};

export function EpisodeViewer({ seasonId, episode, prevHref, nextHref }: ViewerProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cover = episode.images[0];
  const router = useRouter();
  const totalPages = episode.images.length;

  const scrollToIndex = useCallback((next: number) => {
    const target = refs.current[next];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const goPage = useCallback(
    (delta: number) => {
      setPageIndex((prev) => {
        const next = Math.min(Math.max(prev + delta, 0), totalPages - 1);
        scrollToIndex(next);
        return next;
      });
    },
    [scrollToIndex, totalPages]
  );

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape" && document.fullscreenElement) {
        document.exitFullscreen();
        return;
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        if (pageIndex > 0) {
          goPage(-1);
        } else if (prevHref) {
          router.push(prevHref);
        }
      } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        if (pageIndex < totalPages - 1) {
          goPage(1);
        } else if (nextHref) {
          router.push(nextHref);
        }
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goPage, nextHref, pageIndex, prevHref, router, totalPages]);

  useEffect(() => {
    const onFull = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };

    document.addEventListener("fullscreenchange", onFull);
    return () => document.removeEventListener("fullscreenchange", onFull);
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current || !document.fullscreenEnabled) return;

    if (document.fullscreenElement === containerRef.current) {
      await document.exitFullscreen();
      return;
    }

    await containerRef.current.requestFullscreen();
  };

  if (!cover) {
    return null;
  }

  return (
    <div className={styles.viewerShell} ref={containerRef}>
      <div className={styles.controls}>
        <div>
          {seasonId} / {episode.name}
        </div>
        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.navButton}
            disabled={!prevHref}
            onClick={() => prevHref && router.push(prevHref)}
          >
            上一话
          </button>
          <button type="button" className={styles.fullButton} onClick={toggleFullscreen}>
            {isFullscreen ? "退出全屏" : "全屏"}
          </button>
          <button
            type="button"
            className={styles.navButton}
            disabled={!nextHref}
            onClick={() => nextHref && router.push(nextHref)}
          >
            下一话
          </button>
        </div>
        <div className={styles.meta}>
          单页模式
        </div>
      </div>

      <div className={styles.pages}>
        {episode.images.map((image, i) => (
          <div
            key={image.fileName}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={styles.pageItem}
          >
            <img
              className={styles.pageImage}
              src={image.src}
              alt={`${seasonId} ${episode.name} 第 ${i + 1} 页`}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div className={styles.caption}>Page {i + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
