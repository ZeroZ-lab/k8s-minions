import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".gif"];

const findDataRoot = () => {
  let current = process.cwd();
  const fsRoot = path.parse(current).root;

  while (true) {
    const hasS1 = fs.existsSync(path.join(current, "S1"));
    const hasS2 = fs.existsSync(path.join(current, "S2"));
    if (hasS1 || hasS2) {
      return current;
    }

    if (current === fsRoot) {
      return process.cwd();
    }

    current = path.dirname(current);
  }
};

const PROJECT_ROOT = findDataRoot();

export type ComicImage = {
  fileName: string;
  src: string;
};

export type ComicEpisode = {
  name: string;
  images: ComicImage[];
};

export type ComicSeason = {
  id: string;
  episodes: ComicEpisode[];
};

const isImage = (file: string) => IMAGE_EXTENSIONS.includes(path.extname(file).toLowerCase());

const buildImageUrl = (parts: string[]) =>
  `/api/comics/${parts.map(encodeURIComponent).join("/")}`;

const readDirSafe = async (dir: string) => {
  try {
    return await fs.promises.readdir(dir, { withFileTypes: true });
  } catch (error) {
    console.error(`Failed to read directory: ${dir}`, error);
    return [] as fs.Dirent[];
  }
};

export const loadComics = async (): Promise<ComicSeason[]> => {
  const entries = await readDirSafe(PROJECT_ROOT);
  const seasons = entries
    .filter((dirent) => dirent.isDirectory() && /^S\d+/i.test(dirent.name))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  const seasonData = await Promise.all(
    seasons.map(async (season) => {
      const seasonPath = path.join(PROJECT_ROOT, season.name);
      const episodeEntries = await readDirSafe(seasonPath);

      const episodes = await Promise.all(
        episodeEntries
          .filter((dirent) => dirent.isDirectory())
          .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
          .map(async (episode) => {
            const episodePath = path.join(seasonPath, episode.name);
            const files = await readDirSafe(episodePath);
            const images = files
              .filter((file) => file.isFile() && isImage(file.name))
              .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
              .map((file) => ({
                fileName: file.name,
                src: buildImageUrl([season.name, episode.name, file.name]),
              }));

            return {
              name: episode.name,
              images,
            } satisfies ComicEpisode;
          })
      );

      const filteredEpisodes = episodes.filter((episode) => episode.images.length > 0);

      return {
        id: season.name,
        episodes: filteredEpisodes,
      } satisfies ComicSeason;
    })
  );

  return seasonData.filter((season) => season.episodes.length > 0);
};
