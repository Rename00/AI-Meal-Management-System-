const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const messController = require('../controllers/messController');

// Create mess
router.post('/', authenticate, messController.createMess);

// Get user's messes
router.get('/my-messes', authenticate, messController.getUserMesses);

// Join mess by code
router.post('/join', authenticate, messController.joinMessByCode);

// Get mess details
router.get('/:messId', authenticate, messController.getMessDetails);

// Get mess members
router.get('/:messId/members', authenticate, messController.getMessMembers);

// Update mess
router.put('/:messId', authenticate, messController.updateMessDetails);

// Remove member
router.delete('/:messId/members/:memberId', authenticate, messController.removeMember);

module.exports = router;
