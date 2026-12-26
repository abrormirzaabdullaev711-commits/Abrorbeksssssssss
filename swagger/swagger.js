const path = require('node:path');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const pkg = require('../package.json');

function setupSwagger(app) {
  const spec = swaggerJsdoc({
    failOnErrors: true,
    definition: {
      openapi: '3.0.3',
      info: {
        title: 'University API',
        version: pkg.version,
        description: '28 university resources. PUT changes only the fields you send.',
      },
    },
    apis: [path.join(__dirname, '../routes/*.route.js').replaceAll('\\', '/')],
  });

  app.get('/', (req, res) => res.redirect('/api-docs/'));
  app.get(['/api-docs.json', '/openapi.json'], (req, res) => res.json(spec));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(null, {
    customSiteTitle: 'University API',
    swaggerOptions: {
      url: '/api-docs.json',
      validatorUrl: null,
      filter: true,
      docExpansion: 'none',
    },
  }));
}

module.exports = { setupSwagger };
