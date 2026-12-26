/**
 * Centralized APK Release & Download Configuration for FoXus.
 *
 * The website automatically checks the public GitHub Releases API below
 * to pick up newly published `.apk` releases without requiring a redeploy.
 * `APK_DOWNLOAD_URL` and `RELEASE_METADATA` act as the instant verified fallback.
 */

export const GITHUB_REPO_OWNER = 'lakshaykuamr734-ctrl';
export const GITHUB_REPO_NAME = 'FoXus-Updates';
export const GITHUB_LATEST_RELEASE_API = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases/latest`;

export const APK_DOWNLOAD_URL =
  'https://github.com/lakshaykuamr734-ctrl/FoXus-Updates/releases/download/v1.0.29/FoXus-v1.0.29-Release.apk';

export interface ReleaseMetadata {
  appVersion: string | null;
  apkFileName: string | null;
  fileSize: string | null;
  releaseDate: string | null;
  minAndroidVersion: string | null;
  hostingLabel: string;
}

export interface LiveReleaseData {
  downloadUrl: string | null;
  metadata: ReleaseMetadata;
  isLiveSynced: boolean;
}

export const RELEASE_METADATA: ReleaseMetadata = {
  appVersion: '1.0.29',
  apkFileName: 'FoXus-v1.0.29-Release.apk',
  fileSize: '32.5 MB',
  releaseDate: 'December 26, 2026',
  minAndroidVersion: 'Android 7.0+ (API 24)',
  hostingLabel: 'GitHub Releases',
};

const CACHE_KEY = 'foxus_latest_release_cache_v1';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const FETCH_TIMEOUT_MS = 6000;

interface CachedReleaseEntry {
  fetchedAt: number;
  data: LiveReleaseData;
}

interface GitHubAsset {
  name?: string;
  size?: number;
  browser_download_url?: string;
}

interface GitHubLatestReleaseResponse {
  tag_name?: string;
  published_at?: string;
  assets?: GitHubAsset[];
}

function formatBytesToMb(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function formatReleaseDate(isoDate: string | undefined): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function normalizeVersion(tagName: string | undefined): string | null {
  if (!tagName) return null;
  const cleaned = tagName.trim().replace(/^v/i, '');
  return cleaned || null;
}

function readCachedRelease(): CachedReleaseEntry | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedReleaseEntry;
    if (
      !parsed ||
      typeof parsed.fetchedAt !== 'number' ||
      !parsed.data ||
      !parsed.data.metadata ||
      typeof parsed.data.downloadUrl !== 'string'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedRelease(data: LiveReleaseData): void {
  try {
    const entry: CachedReleaseEntry = {
      fetchedAt: Date.now(),
      data,
    };
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getInitialReleaseData(): LiveReleaseData {
  const cached = readCachedRelease();
  if (cached && cached.data.downloadUrl) {
    return cached.data;
  }
  return {
    downloadUrl: resolveApkDownloadUrl(APK_DOWNLOAD_URL),
    metadata: RELEASE_METADATA,
    isLiveSynced: false,
  };
}

/**
 * Fetches the newest published release containing an `.apk` asset from GitHub Releases.
 * Uses a 10-minute localStorage cache to avoid hitting GitHub's anonymous rate limit.
 */
export async function fetchLatestGitHubRelease(
  signal?: AbortSignal
): Promise<LiveReleaseData | null> {
  const cached = readCachedRelease();
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.data;
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  const handleOuterAbort = () => controller.abort();
  signal?.addEventListener('abort', handleOuterAbort);

  try {
    const response = await fetch(GITHUB_LATEST_RELEASE_API, {
      method: 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as GitHubLatestReleaseResponse;
    const assets = Array.isArray(payload.assets) ? payload.assets : [];
    const apkAsset = assets.find(
      (asset) =>
        typeof asset.name === 'string' &&
        asset.name.toLowerCase().endsWith('.apk') &&
        typeof asset.browser_download_url === 'string' &&
        asset.browser_download_url.startsWith('https://')
    );

    if (!apkAsset?.browser_download_url) {
      return null;
    }

    const validatedUrl = resolveApkDownloadUrl(apkAsset.browser_download_url);
    if (!validatedUrl) {
      return null;
    }

    const liveData: LiveReleaseData = {
      downloadUrl: validatedUrl,
      metadata: {
        appVersion: normalizeVersion(payload.tag_name) ?? RELEASE_METADATA.appVersion,
        apkFileName: apkAsset.name ?? RELEASE_METADATA.apkFileName,
        fileSize:
          typeof apkAsset.size === 'number' && apkAsset.size > 0
            ? formatBytesToMb(apkAsset.size)
            : RELEASE_METADATA.fileSize,
        releaseDate: formatReleaseDate(payload.published_at) ?? RELEASE_METADATA.releaseDate,
        minAndroidVersion: RELEASE_METADATA.minAndroidVersion,
        hostingLabel: 'GitHub Releases',
      },
      isLiveSynced: true,
    };

    writeCachedRelease(liveData);
    return liveData;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener('abort', handleOuterAbort);
  }
}

/**
 * Converts a Google Drive share link into a direct binary download URL
 * (bypassing the Drive large-file HTML warning screen via `confirm=t`),
 * and validates that a real external URL is configured.
 */
export function resolveApkDownloadUrl(rawUrl: string = APK_DOWNLOAD_URL): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  // Reject common unconfigured placeholder tokens
  const lower = trimmed.toLowerCase();
  if (
    lower.includes('placeholder') ||
    lower.includes('your_file_id') ||
    lower === '#'
  ) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }

    // Normalize Google Drive share URLs into direct binary download endpoints
    if (
      parsed.hostname.includes('drive.google.com') ||
      parsed.hostname.includes('drive.usercontent.google.com')
    ) {
      const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      const fileId = fileMatch?.[1] ?? parsed.searchParams.get('id');
      if (fileId) {
        return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download&confirm=t`;
      }
    }

    return parsed.toString();
  } catch {
    return null;
  }
}

export function isApkDownloadReady(): boolean {
  return resolveApkDownloadUrl(APK_DOWNLOAD_URL) !== null;
}
