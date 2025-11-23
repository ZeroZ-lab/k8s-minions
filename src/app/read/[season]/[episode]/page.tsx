import Link from "next/link";
import { notFound } from "next/navigation";
import { loadComics } from "@/lib/comics";
import styles from "./page.module.css";
import { EpisodeViewer } from "./viewer";

export const dynamic = "force-dynamic";

export default async function EpisodePage({
  params,
}: {
  params: Promise<{ season: string; episode: string }>;
}) {
  const { season, episode } = await params;
  const seasons = await loadComics();
  const targetSeason = seasons.find((item) => item.id === season);

  if (!targetSeason) return notFound();

  const targetEpisode = targetSeason.episodes.find((item) => item.name === episode);

  if (!targetEpisode) return notFound();

  const episodeIndex = targetSeason.episodes.findIndex((item) => item.name === episode);
  const prevEpisode = episodeIndex > 0 ? targetSeason.episodes[episodeIndex - 1] : undefined;
  const nextEpisode =
    episodeIndex >= 0 && episodeIndex < targetSeason.episodes.length - 1
      ? targetSeason.episodes[episodeIndex + 1]
      : undefined;

  const prevHref = prevEpisode
    ? `/read/${encodeURIComponent(season)}/${encodeURIComponent(prevEpisode.name)}`
    : undefined;
  const nextHref = nextEpisode
    ? `/read/${encodeURIComponent(season)}/${encodeURIComponent(nextEpisode.name)}`
    : undefined;

  return (
    <div className={styles.page}>
      <div className={styles.crumbs}>
        <Link href="/">← 返回列表</Link>
        <span>
          {season} / {episode}
        </span>
      </div>

      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h1>
            {season} · {episode}
          </h1>
          <span className={styles.meta}>{targetEpisode.images.length} 页</span>
        </div>
        <p className={styles.meta}>上下键或左右键切换页面，滚动条支持连续浏览。</p>
      </div>

      <EpisodeViewer
        key={`${season}-${episode}`}
        seasonId={season}
        episode={targetEpisode}
        prevHref={prevHref}
        nextHref={nextHref}
      />
    </div>
  );
}
