/**
 * ARKFAITH (arkfaith.com) — Decap CMS GitHub OAuth 中转 Worker
 * 部署到 Cloudflare Workers 后，请在 Worker 设置中添加以下环境变量/密钥：
 * - GITHUB_CLIENT_ID（纯文本或加密密钥）
 * - GITHUB_CLIENT_SECRET（加密密钥）
 */

const ALLOWED_ORIGINS = [
  'https://arkfaith.com',
  'https://www.arkfaith.com',
  'http://localhost:4321',
];

function escapeJsonForScript(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function renderCallbackHtml(status, content) {
  const payload = escapeJsonForScript(content);
  const allowed = escapeJsonForScript(ALLOWED_ORIGINS);
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <title>正在完成 GitHub 登录...</title>
</head>
<body>
  <p>正在完成 GitHub 授权，请稍候...</p>
  <script>
    (function () {
      var allowedOrigins = ${allowed};
      var message = "authorization:github:${status}:" + JSON.stringify(${payload});
      function receiveMessage(e) {
        if (allowedOrigins.indexOf(e.origin) === -1) {
          return;
        }
        window.opener.postMessage(message, e.origin);
        window.removeEventListener("message", receiveMessage, false);
        window.close();
      }
      window.addEventListener("message", receiveMessage, false);
      if (window.opener) {
        window.opener.postMessage("authorizing:github", "*");
      }
    })();
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/auth') {
      if (!env.GITHUB_CLIENT_ID) {
        return new Response('Missing GITHUB_CLIENT_ID', { status: 500 });
      }
      const state = crypto.randomUUID();
      const scope = url.searchParams.get('scope') || 'repo,user';
      const redirectUri = `${url.origin}/callback`;

      const authorizeUrl = new URL('https://github.com/login/oauth/authorize');
      authorizeUrl.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
      authorizeUrl.searchParams.set('redirect_uri', redirectUri);
      authorizeUrl.searchParams.set('scope', scope);
      authorizeUrl.searchParams.set('state', state);

      return new Response(null, {
        status: 302,
        headers: {
          Location: authorizeUrl.toString(),
          'Set-Cookie': `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/callback; Max-Age=600`,
        },
      });
    }

    if (url.pathname === '/callback') {
      const code = url.searchParams.get('code');
      const state = url.searchParams.get('state');
      const cookieHeader = request.headers.get('Cookie') || '';
      const cookieMatch = cookieHeader.match(/(?:^|;\s*)oauth_state=([^;]+)/);
      const savedState = cookieMatch ? cookieMatch[1] : null;

      if (!code) {
        return new Response(
          renderCallbackHtml('error', { message: 'Missing authorization code' }),
          { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }

      if (!state || !savedState || state !== savedState) {
        return new Response(
          renderCallbackHtml('error', { message: 'Invalid OAuth state' }),
          { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }

      const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'User-Agent': 'arkfaith-cms-oauth',
        },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: `${url.origin}/callback`,
        }),
      });

      const tokenData = await tokenRes.json();

      if (tokenData.error || !tokenData.access_token) {
        return new Response(
          renderCallbackHtml('error', {
            message: tokenData.error_description || tokenData.error || 'OAuth failed',
          }),
          { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }

      return new Response(
        renderCallbackHtml('success', {
          token: tokenData.access_token,
          provider: 'github',
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Set-Cookie': 'oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/callback; Max-Age=0',
          },
        }
      );
    }

    return new Response('ARKFAITH Decap CMS OAuth Proxy is running.', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  },
};
