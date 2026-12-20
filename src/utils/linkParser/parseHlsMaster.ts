/**
 * ╔══════════════════════════════════════════════════╗
 * ║                    AnixartJS                     ║
 * ║    https://github.com/theDesConnet/AnixartJS     ║
 * ║          Licensed under GPL-2.0 License          ║
 * ║                   by DesConnet                   ║
 * ╚══════════════════════════════════════════════════╝
 */

import type { VideoLinks } from "./types";

/**
 * Разбирает HLS master-плейлист и разрешает ссылки относительно его URL.
 *
 * Если передан media-плейлист, возвращает его исходный URL
 * с неопределённым качеством (unknown).
 *
 * @param content - Содержимое HLS-плейлиста.
 * @param playlistUrl - URL исходного плейлиста.
 * @returns Ссылки на воспроизведение, сгруппированные по качеству.
 */
export function parseHlsMaster(
  content: string,
  playlistUrl: string,
): VideoLinks {
  const baseUrl = new URL(playlistUrl);
  const lines = content.trim().split(/\r?\n/);

  if (lines[0]?.trim() !== "#EXTM3U") {
    throw new Error("Ответ не является HLS-плейлистом");
  }

  const links: VideoLinks = {};
  let pendingQuality: string | null = null;
  let isMediaPlaylist = false;
  let isMasterPlaylist = false;

  for (const rawLine of lines.slice(1)) {
    const line = rawLine.trim();

    if (!line) continue;

    if (line.startsWith("#EXTINF:")) {
      isMediaPlaylist = true;
    }

    if (line.startsWith("#EXT-X-STREAM-INF:")) {
      isMasterPlaylist = true;

      const attributes = line.slice("#EXT-X-STREAM-INF:".length);
      const attributePattern = /(?:^|,)([A-Z0-9-]+)=("[^"]*"|[^,]*)/g;

      pendingQuality = "unknown";

      for (const match of attributes.matchAll(attributePattern)) {
        if (match[1] !== "RESOLUTION") continue;

        const resolution = /^(\d+)x(\d+)$/.exec(match[2] ?? "");
        const height = resolution?.[2];

        if (height && Number(height) > 0) {
          pendingQuality = String(Number(height));
        }
      }

      continue;
    }

    if (line.startsWith("#EXT")) {
      pendingQuality = null;
      continue;
    }

    if (line.startsWith("#")) continue;
    if (pendingQuality === null) continue;

    const sourceUrl = new URL(line, baseUrl);

    if (sourceUrl.protocol !== "https:" && sourceUrl.protocol !== "http:") {
      throw new Error(`Недопустимый протокол: ${sourceUrl.protocol}`);
    }

    const sources = (links[pendingQuality] ??= []);

    if (!sources.some((source) => source.src === sourceUrl.href)) {
      sources.push({
        src: sourceUrl.href,
        type: "application/vnd.apple.mpegurl",
      });
    }

    pendingQuality = null;
  }

  if (isMediaPlaylist && !isMasterPlaylist) {
    if (baseUrl.protocol !== "https:" && baseUrl.protocol !== "http:") {
      throw new Error(`Недопустимый протокол: ${baseUrl.protocol}`);
    }

    links.unknown = [
      {
        src: baseUrl.href,
        type: "application/vnd.apple.mpegurl",
      },
    ];
  }

  return links;
}
