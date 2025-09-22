module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS'),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
  // Tambahkan bagian cors di sini
  settings: {
    cors: {
      enabled: true,
      origin: ['http://localhost:5173'], // Pastikan alamat ini benar
    },
  },
});