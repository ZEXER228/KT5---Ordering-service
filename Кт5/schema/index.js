const db = require('../db');

const orderSchema = new db.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  versionKey: false
});

orderSchema.set('toJSON', {
  transform: (document, result) => {
    result.id = result._id.toString();
    delete result._id;
    return result;
  }
});

exports.Order = db.models.Order || db.model('Order', orderSchema);
