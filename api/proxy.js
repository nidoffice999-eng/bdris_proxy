module.exports = async (req, res) => {
  try {
    const path = req.query.path || '/';
    const cleanPath = path.startsWith('/') ? path : '/' + path;
    const targetUrl = 'https://bdris.gov.bd' + cleanPath;

    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': req.headers['accept'] || '*/*'
    };

    if (req.headers['cookie']) {
      headers['Cookie'] = req.headers['cookie'];
    }

    const options = {
      method: req.method,
      headers: headers,
      redirect: 'follow'
    };

    if (req.method === 'POST' && req.body) {
      if (typeof req.body === 'string') {
        options.body = req.body;
      } else {
        options.body = new URLSearchParams(req.body).toString();
        headers['Content-Type'] = 'application/x-www-form-urlencoded';
      }
    }

    const response = await fetch(targetUrl, options);
    const contentType = response.headers.get('content-type');
    if (contentType) {
      res.setHeader('Content-Type', contentType);
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    res.status(response.status).send(buffer);
  } catch (error) {
    res.status(500).send('Proxy Error: ' + error.message);
  }
};
