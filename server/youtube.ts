import { SCHOOL_INFO } from './constants.ts';

export interface YouTubeStatusInfo {
  configured: boolean;
  status: 'Terhubung' | 'Belum Terhubung' | 'Gagal terhubung';
  channelUrl: string;
  channelId: string;
  verifiedChannelId: string | null;
  verifiedChannelTitle: string | null;
  channelMatched: boolean;
  clientIdConfigured: boolean;
  clientSecretConfigured: boolean;
  refreshTokenConfigured: boolean;
  channelIdConfigured: boolean;
  message: string;
  checkedAt: string;
}

export async function checkYouTubeConnection(verifyLive = false): Promise<YouTubeStatusInfo> {
  const clientId = (process.env.YOUTUBE_CLIENT_ID || '').trim();
  const clientSecret = (process.env.YOUTUBE_CLIENT_SECRET || '').trim();
  const refreshToken = (process.env.YOUTUBE_REFRESH_TOKEN || '').trim();
  const targetChannelId = (process.env.YOUTUBE_CHANNEL_ID || SCHOOL_INFO.youtubeChannelId).trim();

  const clientIdConfigured = Boolean(clientId);
  const clientSecretConfigured = Boolean(clientSecret);
  const refreshTokenConfigured = Boolean(refreshToken);
  const channelIdConfigured = Boolean(targetChannelId);
  const checkedAt = new Date().toISOString();

  if (!clientIdConfigured || !clientSecretConfigured || !refreshTokenConfigured) {
    const missing: string[] = [];
    if (!clientIdConfigured) missing.push('YOUTUBE_CLIENT_ID');
    if (!clientSecretConfigured) missing.push('YOUTUBE_CLIENT_SECRET');
    if (!refreshTokenConfigured) missing.push('YOUTUBE_REFRESH_TOKEN');

    return {
      configured: false,
      status: 'Belum Terhubung',
      channelUrl: SCHOOL_INFO.youtubeChannelUrl,
      channelId: targetChannelId,
      verifiedChannelId: null,
      verifiedChannelTitle: null,
      channelMatched: false,
      clientIdConfigured,
      clientSecretConfigured,
      refreshTokenConfigured,
      channelIdConfigured,
      message: `Kredensial OAuth 2.0 YouTube belum lengkap di server. Tambahkan: ${missing.join(', ')} pada Settings > Secrets.`,
      checkedAt,
    };
  }

  if (!verifyLive) {
    return {
      configured: true,
      status: 'Terhubung',
      channelUrl: SCHOOL_INFO.youtubeChannelUrl,
      channelId: targetChannelId,
      verifiedChannelId: null,
      verifiedChannelTitle: null,
      channelMatched: false,
      clientIdConfigured,
      clientSecretConfigured,
      refreshTokenConfigured,
      channelIdConfigured,
      message:
        'Variabel OAuth YouTube sudah tersedia di server. Tekan "Uji Koneksi YouTube" untuk memverifikasi token dan kecocokan channel.',
      checkedAt,
    };
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
      }).toString(),
    });

    const tokenJson = (await tokenRes.json().catch(() => ({}))) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (!tokenRes.ok || !tokenJson.access_token) {
      return {
        configured: true,
        status: 'Gagal terhubung',
        channelUrl: SCHOOL_INFO.youtubeChannelUrl,
        channelId: targetChannelId,
        verifiedChannelId: null,
        verifiedChannelTitle: null,
        channelMatched: false,
        clientIdConfigured,
        clientSecretConfigured,
        refreshTokenConfigured,
        channelIdConfigured,
        message: `Token OAuth YouTube gagal diperbarui: ${tokenJson.error_description || tokenJson.error || `HTTP ${tokenRes.status}`}. Periksa YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, dan YOUTUBE_REFRESH_TOKEN.`,
        checkedAt,
      };
    }

    const chRes = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` },
    });
    const chJson = (await chRes.json().catch(() => ({}))) as {
      items?: Array<{ id?: string; snippet?: { title?: string } }>;
      error?: { message?: string };
    };

    if (!chRes.ok) {
      return {
        configured: true,
        status: 'Gagal terhubung',
        channelUrl: SCHOOL_INFO.youtubeChannelUrl,
        channelId: targetChannelId,
        verifiedChannelId: null,
        verifiedChannelTitle: null,
        channelMatched: false,
        clientIdConfigured,
        clientSecretConfigured,
        refreshTokenConfigured,
        channelIdConfigured,
        message: `Gagal membaca data channel dari YouTube Data API: ${chJson.error?.message || `HTTP ${chRes.status}`}. Pastikan YouTube Data API v3 aktif di Google Cloud Project.`,
        checkedAt,
      };
    }

    const first = chJson.items?.[0];
    const verifiedChannelId = first?.id || null;
    const verifiedChannelTitle = first?.snippet?.title || null;
    const channelMatched = Boolean(verifiedChannelId && verifiedChannelId === targetChannelId);

    if (!verifiedChannelId) {
      return {
        configured: true,
        status: 'Gagal terhubung',
        channelUrl: SCHOOL_INFO.youtubeChannelUrl,
        channelId: targetChannelId,
        verifiedChannelId: null,
        verifiedChannelTitle: null,
        channelMatched: false,
        clientIdConfigured,
        clientSecretConfigured,
        refreshTokenConfigured,
        channelIdConfigured,
        message: 'Akun Google yang terotorisasi belum memiliki channel YouTube aktif.',
        checkedAt,
      };
    }

    if (!channelMatched) {
      return {
        configured: true,
        status: 'Gagal terhubung',
        channelUrl: SCHOOL_INFO.youtubeChannelUrl,
        channelId: targetChannelId,
        verifiedChannelId,
        verifiedChannelTitle,
        channelMatched: false,
        clientIdConfigured,
        clientSecretConfigured,
        refreshTokenConfigured,
        channelIdConfigured,
        message: `Token valid untuk channel "${verifiedChannelTitle || verifiedChannelId}" (${verifiedChannelId}), tetapi tidak cocok dengan channel target ${targetChannelId}.`,
        checkedAt,
      };
    }

    return {
      configured: true,
      status: 'Terhubung',
      channelUrl: SCHOOL_INFO.youtubeChannelUrl,
      channelId: targetChannelId,
      verifiedChannelId,
      verifiedChannelTitle,
      channelMatched: true,
      clientIdConfigured,
      clientSecretConfigured,
      refreshTokenConfigured,
      channelIdConfigured,
      message: `Kanal YouTube "${verifiedChannelTitle || targetChannelId}" (${verifiedChannelId}) berhasil diverifikasi dan siap digunakan.`,
      checkedAt,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Kesalahan jaringan tidak diketahui';
    return {
      configured: true,
      status: 'Gagal terhubung',
      channelUrl: SCHOOL_INFO.youtubeChannelUrl,
      channelId: targetChannelId,
      verifiedChannelId: null,
      verifiedChannelTitle: null,
      channelMatched: false,
      clientIdConfigured,
      clientSecretConfigured,
      refreshTokenConfigured,
      channelIdConfigured,
      message: `Tidak dapat menjangkau server OAuth/YouTube Google: ${msg}`,
      checkedAt,
    };
  }
}
