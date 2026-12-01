const db = require('mongoose');

db.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/orders');

module.exports = db;
