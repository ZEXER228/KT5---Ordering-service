const isValidId = (id) => /^[a-fA-F0-9]{24}$/.test(id);

module.exports = (app, db) => {
  app.get('/orders', async () => {
    const Order = require('../schema').Order;
    const orders = await Order.find().sort({ date: -1 });

    return {
      count: orders.length,
      orders: orders.map((order) => order.toJSON())
    };
  });

  app.get('/order/:id', async (request, reply) => {
    const Order = require('../schema').Order;
    const { id } = request.params;

    if (!isValidId(id)) {
      return reply.code(400).send({ message: 'Invalid order id' });
    }

    const order = await Order.findById(id);

    if (!order) {
      return reply.code(404).send({ message: 'Order not found' });
    }

    return order.toJSON();
  });
};
