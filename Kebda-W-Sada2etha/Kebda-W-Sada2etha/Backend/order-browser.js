const { createHash, randomBytes } = require('node:crypto');

const cookieName = 'kebda-orders';

function orderBrowser(req, res, next) {
  const origin = req.get('Origin');
  if (req.method !== 'GET' && req.method !== 'HEAD' && origin
    && origin !== req.protocol + '://' + req.get('Host')) {
    return res.status(403).json({ message: 'Use the restaurant site to manage orders.' });
  }

  const cookie = req.headers.cookie?.split(';').map((entry) => entry.trim())
    .find((entry) => entry.startsWith(cookieName + '='));
  let token = cookie?.slice(cookieName.length + 1);
  if (!token || !/^[0-9a-f]{64}$/.test(token)) {
    token = randomBytes(32).toString('hex');
    res.cookie(cookieName, token, {
      httpOnly: true,
      sameSite: 'strict',
      secure: req.secure,
      maxAge: 365 * 24 * 60 * 60 * 1000,
      path: '/'
    });
  }
  res.set('Cache-Control', 'no-store');
  req.orderOwner = createHash('sha256').update(token).digest('hex');
  next();
}

module.exports = orderBrowser;

