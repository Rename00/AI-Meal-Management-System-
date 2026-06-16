const Mess = require('../models/Mess');
const User = require('../models/User');
const { USER_ROLES } = require('../config/constants');

// Create Mess
const createMess = async (req, res, next) => {
  try {
    const {
      name,
      description,
      address,
      city,
      country,
      phone,
      email,
      mealSubmissionDeadline,
      mealCutOffTime,
    } = req.body;

    const mess = new Mess({
      name,
      description,
      location: { address, city, country: country || 'Bangladesh' },
      manager: req.user._id,
      phone,
      email,
      mealSubmissionDeadline: mealSubmissionDeadline || 23,
      mealCutOffTime: mealCutOffTime || 6,
      members: [req.user._id],
      memberCount: 1,
    });

    await mess.save();

    res.status(201).json({
      success: true,
      message: 'Mess created successfully',
      data: mess,
    });
  } catch (error) {
    next(error);
  }
};

// Get Mess Details
const getMessDetails = async (req, res, next) => {
  try {
    const { messId } = req.params;

    const mess = await Mess.findById(messId)
      .populate('manager', 'firstName lastName email phone')
      .populate('accountant', 'firstName lastName email phone')
      .populate('members', 'firstName lastName email phone');

    if (!mess) {
      return res.status(404).json({ success: false, message: 'Mess not found' });
    }

    res.status(200).json({
      success: true,
      data: mess,
    });
  } catch (error) {
    next(error);
  }
};

// Get User Messes
const getUserMesses = async (req, res, next) => {
  try {
    const messes = await Mess.find({
      $or: [{ manager: req.user._id }, { members: req.user._id }],
    }).select('name inviteCode status subscriptionPlan memberCount stats');

    res.status(200).json({
      success: true,
      data: messes,
    });
  } catch (error) {
    next(error);
  }
};

// Join Mess by Invite Code
const joinMessByCode = async (req, res, next) => {
  try {
    const { inviteCode } = req.body;

    const mess = await Mess.findOne({ inviteCode });
    if (!mess) {
      return res.status(404).json({ success: false, message: 'Invalid invite code' });
    }

    if (mess.members.includes(req.user._id)) {
      return res.status(400).json({ success: false, message: 'Already a member of this mess' });
    }

    mess.members.push(req.user._id);
    mess.memberCount = mess.members.length;
    await mess.save();

    res.status(200).json({
      success: true,
      message: 'Joined mess successfully',
      data: mess,
    });
  } catch (error) {
    next(error);
  }
};

// Update Mess Details
const updateMessDetails = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { name, description, phone, email, mealSubmissionDeadline, mealCutOffTime } = req.body;

    const mess = await Mess.findById(messId);
    if (!mess) {
      return res.status(404).json({ success: false, message: 'Mess not found' });
    }

    if (mess.manager.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    if (name) mess.name = name;
    if (description) mess.description = description;
    if (phone) mess.phone = phone;
    if (email) mess.email = email;
    if (mealSubmissionDeadline) mess.mealSubmissionDeadline = mealSubmissionDeadline;
    if (mealCutOffTime) mess.mealCutOffTime = mealCutOffTime;

    await mess.save();

    res.status(200).json({
      success: true,
      message: 'Mess updated successfully',
      data: mess,
    });
  } catch (error) {
    next(error);
  }
};

// Remove Member from Mess
const removeMember = async (req, res, next) => {
  try {
    const { messId, memberId } = req.params;

    const mess = await Mess.findById(messId);
    if (!mess) {
      return res.status(404).json({ success: false, message: 'Mess not found' });
    }

    if (mess.manager.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    mess.members = mess.members.filter((m) => m.toString() !== memberId);
    mess.memberCount = mess.members.length;
    await mess.save();

    res.status(200).json({
      success: true,
      message: 'Member removed successfully',
      data: mess,
    });
  } catch (error) {
    next(error);
  }
};

// Get Mess Members
const getMessMembers = async (req, res, next) => {
  try {
    const { messId } = req.params;

    const mess = await Mess.findById(messId).populate('members', 'firstName lastName email phone');

    if (!mess) {
      return res.status(404).json({ success: false, message: 'Mess not found' });
    }

    res.status(200).json({
      success: true,
      data: mess.members,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMess,
  getMessDetails,
  getUserMesses,
  joinMessByCode,
  updateMessDetails,
  removeMember,
  getMessMembers,
};
