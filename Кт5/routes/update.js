const isValidId = (id) => /^[a-fA-F0-9]{24}$/.test(id);

module.exports = (app, db) => {
  app.put('/order/:id', async (request, reply) => {
    const Order = require('../schema').Order;
    const { id } = request.params;
    const name = typeof request.body?.name === 'string' ? request.body.name.trim() : '';

    if (!isValidId(id)) {
      return reply.code(400).send({ message: 'Invalid order id' });
    }

    if (!name) {
      return reply.code(400).send({ message: 'Name is required' });
    }

    const order = await Order.findByIdAndUpdate(id, { name }, { new: true, runValidators: true });

    if (!order) {
      return reply.code(404).send({ message: 'Order not found' });
    }

    return reply.code(204).send();
  });
};
