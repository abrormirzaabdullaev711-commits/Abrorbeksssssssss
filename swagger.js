import { fileURLToPath } from 'node:url';
import swaggerJsdoc from 'swagger-jsdoc';

export function makeOpenApi(resources) {
  const tags = Object.entries(resources).map(([name, resource]) => ({
    name, description: resource.title,
  }));

  // Endpointlar routes/*.route.js ichidagi @swagger izohlaridan o‘qiladi.
  const directory = fileURLToPath(new URL('./routes/', import.meta.url)).replaceAll('\\', '/');
  return swaggerJsdoc({
    failOnErrors: true,
    apis: [directory + '*.route.js'],
    definition: {
      openapi: '3.1.0',
      info: {
        title: 'Universitet API',
        version: '1.7.1',
        description: 'Jadvalni tanlang va Try it out tugmasini bosing. Qidirish uchun search bo‘limida q ni kiriting.',
      },
      tags,
    },
  });
}
