module.exports = (app, db) => {
  app.post('/order', async (request, reply) => {
    const Order = require('../schema').Order;
    const name = typeof request.body?.name === 'string' ? request.body.name.trim() : '';

    if (!name) {
      return reply.code(400).send({ message: 'Name is required' });
    }

    const order = await Order.create({ name });

    return reply.code(201).send({
      message: 'Order created successfully',
      order: order.toJSON()
    });
  });
};
