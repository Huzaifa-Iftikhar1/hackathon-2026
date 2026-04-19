const express = require('express');
const { getRequests, createRequest, getRequestById, offerHelp, updateStatus } = require('../controllers/requestController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', getRequests);
router.post('/', protect, createRequest);
router.get('/:id', getRequestById);
router.post('/:id/helpers', protect, offerHelp);
router.put('/:id/status', protect, updateStatus);

module.exports = router;
