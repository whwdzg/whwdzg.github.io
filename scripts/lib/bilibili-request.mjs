/** Shared Bilibili HTTP session.
 *
 * Bilibili rejects many CI-originated requests with HTTP 412 unless a fresh
 * browser fingerprint cookie is present. Keep one cookie jar per process and
 * refresh it after rate-limit failures instead of copying ad-hoc headers into
 * every sync script.
 */
const DESKTOP_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function buildCookie(buvid3, buvid4) {
  const envCookie = String(process.env.BILIBILI_COOKIE ?? '').trim().replace(/;+\s*$/, '');
  const parts = [
    envCookie,
    buvid3 ? `buvid3=${buvid3}` : '',
    buvid4 ? `buvid4=${buvid4}` : '',
    `b_nut=${Math.floor(Date.now() / 1000)}`,
  ].filter(Boolean);
  return parts.join('; ') + (parts.length ? ';' : '');
}

export function createBilibiliClient({ referer = 'https://www.bilibili.com/' } = {}) {
  let cookie = String(process.env.BILIBILI_COOKIE ?? '').trim();
  let lastRefresh = 0;

  const headers = (extra = {}) => {
    const result = {
      'User-Agent': DESKTOP_UA,
      Accept: 'application/json, text/plain, */*',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
      Origin: 'https://www.bilibili.com',
      Referer: extra.Referer || referer,
      ...extra,
    };
    if (cookie) result.Cookie = cookie;
    return result;
  };

  async function refresh(force = false) {
    if (!force && cookie && Date.now() - lastRefresh < 4 * 60_000) return cookie;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await fetch('https://api.bilibili.com/x/frontend/finger/spi', {
          headers: {
            'User-Agent': DESKTOP_UA,
            Accept: 'application/json, text/plain, */*',
            'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
            Referer: 'https://www.bilibili.com/',
          },
          signal: AbortSignal.timeout(20_000),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();
        if (json.code !== 0) throw new Error(`Bilibili ${json.code}`);
        cookie = buildCookie(json.data?.b_3, json.data?.b_4);
        lastRefresh = Date.now();
        return cookie;
      } catch (error) {
        if (attempt === 2) {
          console.warn('[bili-http] cookie refresh failed:', error.message);
          return cookie;
        }
        await sleep(900 * (attempt + 1));
      }
    }
    return cookie;
  }

  async function request(url, { referer: requestReferer, retries = 4, timeout = 25_000 } = {}) {
    await refresh();
    let lastError;
    for (let attempt = 0; attempt < retries; attempt += 1) {
      try {
        const response = await fetch(url, {
          headers: headers({ Referer: requestReferer || referer }),
          signal: AbortSignal.timeout(timeout),
        });
        if (response.status === 412) throw new Error('HTTP 412');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();
        if (json.code === 0) return { data: json.data, json };
        if (json.code === -412 || json.code === -352 || json.code === -799) {
          throw new Error(`Bilibili ${json.code}: ${json.message ?? ''}`);
        }
        throw new Error(`Bilibili ${json.code}: ${json.message ?? ''}`);
      } catch (error) {
        lastError = error;
        if (attempt === retries - 1) break;
        if (/412|352|799|banned|risk/i.test(error.message)) await refresh(true);
        await sleep(1200 * (attempt + 1));
      }
    }
    throw lastError;
  }

  async function json(url, options) {
    return (await request(url, options)).data;
  }

  async function fetchRaw(url, { referer: requestReferer, retries = 3, timeout = 25_000 } = {}) {
    await refresh();
    let lastError;
    for (let attempt = 0; attempt < retries; attempt += 1) {
      try {
        const response = await fetch(url, {
          headers: headers({ Referer: requestReferer || referer, Accept: '*/*' }),
          signal: AbortSignal.timeout(timeout),
        });
        if (response.status === 412) throw new Error('HTTP 412');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response;
      } catch (error) {
        lastError = error;
        if (attempt === retries - 1) break;
        if (/412|banned|risk/i.test(error.message)) await refresh(true);
        await sleep(900 * (attempt + 1));
      }
    }
    throw lastError;
  }

  return {
    json,
    request,
    fetchRaw,
    refresh,
    headers,
    getCookie: () => cookie,
  };
}
