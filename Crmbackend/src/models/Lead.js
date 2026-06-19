const mongoose = require('mongoose');
const LEAD_STATUS = require('../constants/leadStatus');

const LeadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  companyName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  source: {
    type: String,
    trim: true,
    default: 'Manual'
  },
  status: {
    type: String,
    enum: Object.values(LEAD_STATUS),
    default: LEAD_STATUS.NEW
  },
  priority: {
    type: String,
    enum: ['LOW', 'MEDIUM', 'HIGH', 'low', 'medium', 'high'],
    default: 'MEDIUM'
  },
  value: {
    type: Number,
    default: 0
  },
  notes: {
    type: String,
    default: ''
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Support both 'companyName' (backend schema) and 'company' (frontend key)
LeadSchema.virtual('company').get(function() {
  return this.companyName;
}).set(function(val) {
  this.companyName = val;
});

LeadSchema.set('toJSON', { virtuals: true });
LeadSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Lead', LeadSchema);
