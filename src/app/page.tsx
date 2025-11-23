import { loadComics } from "@/lib/comics";
import { EpisodeCard } from "@/components/episode-card";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function Home() {
  const seasons = await loadComics();
  const totalEpisodes = seasons.reduce(
    (count, season) => count + season.episodes.length,
    0
  );
  const totalPages = seasons.reduce(
    (count, season) =>
      count +
      season.episodes.reduce((episodeCount, episode) => {
        return episodeCount + episode.images.length;
      }, 0),
    0
  );

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div>
          <p className={styles.kicker}>K8s Minions · Comic Reader</p>
          <h1 className={styles.title}>《Kubernetes小黄人工程师》</h1>
          <p className={styles.subtitle}>
            《Kubernetes小黄人工程师》用漫画讲 Kubernetes：从 Pod / Deployment 等核心对象，
            到多租户、网络、存储、调度、GitOps、AI 自治等进阶主题，每集都是一段云原生
            小黄人的成长故事。
          </p>
          <div className={styles.stats}>
            <div>
              <span className={styles.statLabel}>季数</span>
              <span className={styles.statValue}>{seasons.length}</span>
            </div>
            <div>
              <span className={styles.statLabel}>Episode</span>
              <span className={styles.statValue}>{totalEpisodes}</span>
            </div>
            <div>
              <span className={styles.statLabel}>页数</span>
              <span className={styles.statValue}>{totalPages}</span>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        {seasons.length === 0 ? (
          <p className={styles.empty}>未找到漫画图片，请在仓库根目录放置 S1 / S2。</p>
        ) : (
          seasons.map((season) => (
            <section key={season.id} className={styles.season}>
              <div className={styles.seasonHeader}>
                <div>
                  <p className={styles.kicker}>Season</p>
                  <h2>{season.id}</h2>
                </div>
                <p className={styles.meta}>
                  {season.episodes.length} 集 · {season.episodes.reduce((p, e) => p + e.images.length, 0)} 页
                </p>
              </div>

              <div className={styles.episodes}>
                {season.episodes.map((episode) => (
                  <EpisodeCard key={`${season.id}-${episode.name}`} seasonId={season.id} episode={episode} />
                ))}
              </div>
            </section>
          ))
        )}
      </main>
    </div>
  );
}
