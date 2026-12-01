const Fastify = require('fastify');
const db = require('./db');

const app = Fastify({
  logger: true
});

require('./routes')(app, db);

const start = async () => {
  try {
    await app.listen({ port: Number(process.env.PORT) || 3000, host: '0.0.0.0' });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

if (require.main === module) {
  start();
}

module.exports = app;
