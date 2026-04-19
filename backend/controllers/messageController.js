const Message = require('../models/Message');

// @route GET /api/messages/:userId
const getMessages = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user._id, receiver: req.params.userId },
        { sender: req.params.userId, receiver: req.user._id }
      ]
    }).sort({ createdAt: 1 }).populate('sender receiver', 'name');
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/messages
const sendMessage = async (req, res) => {
  try {
    const { receiver, message } = req.body;
    const newMessage = await Message.create({
      sender: req.user._id,
      receiver,
      message
    });
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMessages, sendMessage };
