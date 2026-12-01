// Decap CMS GitHub girişi — 2. adım: GitHub'dan dönen kodu erişim anahtarına çevirip panele iletir.
module.exports = async (req, res) => {
  const { code, state } = req.query || {};
  const cookie = (req.headers.cookie || '').split(';').map((c) => c.trim()).find((c) => c.startsWith('decap_state='));
  const expected = cookie ? cookie.split('=')[1] : null;

  const reply = (status, content) => {
    const payload = JSON.stringify(content).replace(/</g, '\\u003c');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(`<!doctype html><html><body><script>
(function () {
  function receive(e) {
    window.opener.postMessage('authorization:github:${status}:' + JSON.stringify(${payload}), e.origin);
    window.removeEventListener('message', receive, false);
  }
  window.addEventListener('message', receive, false);
  window.opener.postMessage('authorizing:github', '*');
})();
</script></body></html>`);
  };

  if (!code || !state || state !== expected) {
    reply('error', { message: 'Geçersiz giriş isteği, lütfen tekrar deneyin.' });
    return;
  }
  try {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code }),
    });
    const data = await r.json();
    if (!data.access_token) throw new Error(data.error_description || 'Erişim anahtarı alınamadı');
    reply('success', { token: data.access_token, provider: 'github' });
  } catch (err) {
    reply('error', { message: String(err.message || err) });
  }
};
