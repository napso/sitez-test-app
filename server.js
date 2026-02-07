const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Sitez Test App</title>
      <style>
        body { font-family: system-ui; max-width: 600px; margin: 50px auto; padding: 20px; }
        h1 { color: #4F46E5; }
        .success { background: #D1FAE5; padding: 20px; border-radius: 8px; }
      </style>
    </head>
    <body>
      <h1>🚀 Sitez Deployment Success!</h1>
      <div class="success">
        <p><strong>Deployed at:</strong> ${new Date().toISOString()}</p>
        <p><strong>Node version:</strong> ${process.version}</p>
        <p><strong>Environment:</strong> ${process.env.NODE_ENV || 'development'}</p>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
