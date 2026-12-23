/**
 * Centralized APK Release & Download Configuration for FoXus.
 *
 * HOW TO CONNECT YOUR HOSTED APK (Google Drive, GitHub Releases, or Firebase Storage):
 * 1. Paste your hosted APK URL into `APK_DOWNLOAD_URL` below.
 *    - Google Drive: You may paste either a standard share link
 *      ("https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing")
 *      or a direct download link ("https://drive.google.com/uc?export=download&id=<FILE_ID>").
 *      `resolveApkDownloadUrl()` automatically converts Drive share links to direct downloads.
 *    - GitHub Releases: "https://github.com/<owner>/<repo>/releases/download/vX.Y.Z/FoXus-vX.Y.Z.apk"
 *    - Firebase Storage: Public HTTPS download URL from Firebase Storage.
 * 2. Fill in the verified release metadata below once confirmed from your signed APK build.
 *    Leave fields as `null` until verified so unverified numbers are never displayed.
 */

export const APK_DOWNLOAD_URL =
  'https://github.com/lakshaykuamr734-ctrl/FoXus-app/releases/download/v1.0.1onpublish/FoXus-Latest-Release-20.apk';

export interface ReleaseMetadata {
  appVersion: string | null;
  apkFileName: string | null;
  fileSize: string | null;
  releaseDate: string | null;
  minAndroidVersion: string | null;
  hostingLabel: string;
}

export const RELEASE_METADATA: ReleaseMetadata = {
  appVersion: '1.0.26',
  apkFileName: 'FoXus-Latest-Release-20.apk',
  fileSize: '27.6 MB',
  releaseDate: 'December 23, 2026',
  minAndroidVersion: 'Android 7.0+ (API 24)',
  hostingLabel: 'GitHub Releases',
};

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
