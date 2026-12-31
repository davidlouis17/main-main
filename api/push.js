const webpush = require('web-push');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const publicKey = process.env.VAPID_PUBLIC_KEY || 'BGMbGc3hxpkzIdTt6ot_-a6P2F3W-BmbSF8INCbQbvayjtBK8-DOPKuzvXdN-eKsMzAOItBz3b9v9Djr24wDe7I';
  const privateKey = process.env.VAPID_PRIVATE_KEY || '3qS26-opyadKSM-jBKGqd7OmgKwo35xuSGrY1RbPvCg';

  webpush.setVapidDetails(
    'mailto:david@example.com',
    publicKey,
    privateKey
  );

  const { subscription, title, body } = req.body || {};
  if (!subscription || !subscription.endpoint) {
    return res.status(400).json({ error: 'Subscription tidak ditemukan' });
  }

  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: title || 'NYE Tracker',
        body: body || 'Ada update baru!'
      })
    );
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
