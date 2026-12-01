const isValidId = (id) => /^[a-fA-F0-9]{24}$/.test(id);

module.exports = (app, db) => {
  app.delete('/order/:id', async (request, reply) => {
    const Order = require('../schema').Order;
    const { id } = request.params;

    if (!isValidId(id)) {
      return reply.code(400).send({ message: 'Invalid order id' });
    }

    const order = await Order.findByIdAndDelete(id);

    if (!order) {
      return reply.code(404).send({ message: 'Order not found' });
    }

    return {
      message: 'Order deleted successfully',
      order: order.toJSON()
    };
  });
};
