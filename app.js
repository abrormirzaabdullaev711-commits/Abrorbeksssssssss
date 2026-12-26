const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes');
const { setupSwagger } = require('./swagger/swagger');

const app = express();
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 3000;
const origins = process.env.CORS_ORIGIN?.split(',').map(origin => origin.trim());

app.use(cors({ origin: origins || '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, status: 'ok' });
});

setupSwagger(app);
app.use('/api', routes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Invalid JSON payload' });
  }

  const status = err.status || 500;
  const message = status >= 500 ? 'Internal server error' : 'Invalid request';
  return res.status(status).json({ success: false, message });
});

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connection established successfully.');

    const server = app.listen(PORT, HOST, () => {
      console.log(`Server running on http://${HOST}:${PORT}`);
      console.log(`Swagger UI available at http://${HOST}:${PORT}/api-docs`);
    });
    server.on('error', error => {
      console.error('Failed to start server:', error.message);
      process.exit(1);
    });
  } catch (error) {
    console.error('Failed to connect to PostgreSQL:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
