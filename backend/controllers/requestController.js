const Request = require('../models/Request');
const Notification = require('../models/Notification');

// @route GET /api/requests
const getRequests = async (req, res) => {
  try {
    const { category, urgency, tags } = req.query;
    let query = {};
    if (category) query.category = category;
    if (urgency) query.urgency = urgency;
    if (tags) query.tags = { $in: tags.split(',') };

    const requests = await Request.find(query).populate('createdBy', 'name trustScore').sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/requests
const createRequest = async (req, res) => {
  try {
    const { title, description, category, tags, urgency } = req.body;
    const request = await Request.create({
      title,
      description,
      category,
      tags,
      urgency,
      createdBy: req.user._id
    });
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/requests/:id
const getRequestById = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('createdBy', 'name trustScore')
      .populate('helpers', 'name');
    if (request) {
      res.json(request);
    } else {
      res.status(404).json({ message: 'Request not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/requests/:id/helpers
const offerHelp = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }
    
    if (request.helpers.includes(req.user._id)) {
      return res.status(400).json({ message: 'You have already offered help' });
    }

    request.helpers.push(req.user._id);
    await request.save();

    // Create Notification for the creator
    await Notification.create({
      userId: request.createdBy,
      type: 'HELP_OFFERED',
      message: `${req.user.name} has offered to help with your request "${request.title}"`,
      link: `/requests/${request._id}`
    });

    res.json({ message: 'Help offered successfully', request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/requests/:id/status
const updateStatus = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }
    
    // Only creator can update status
    if (request.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update status' });
    }

    request.status = req.body.status || request.status;
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRequests, createRequest, getRequestById, offerHelp, updateStatus };
