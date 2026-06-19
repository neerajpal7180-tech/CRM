const Lead = require('../models/Lead');
const StatusHistory = require('../models/StatusHistory');
const Comment = require('../models/Comment');
const User = require('../models/User');
const { getPaginationMetadata } = require('../utils/pagination');

class LeadService {
  async createLead(data, userId) {
    // Map company to companyName
    const leadData = { ...data };
    if (leadData.company && !leadData.companyName) {
      leadData.companyName = leadData.company;
    }
    leadData.createdBy = userId;

    const lead = await Lead.create(leadData);
    return await Lead.findById(lead._id).populate('createdBy', 'name email').populate('assignedTo', 'name email');
  }

  async getLeads(query) {
    const page = parseInt(query.page, 10) || 1;
    const limit = parseInt(query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const filter = {};

    // Search filter (name, companyName, or email)
    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: 'i' } },
        { companyName: { $regex: query.search, $options: 'i' } },
        { email: { $regex: query.search, $options: 'i' } }
      ];
    }

    // Status filter
    if (query.status) {
      filter.status = query.status;
    }

    // Priority filter
    if (query.priority) {
      filter.priority = query.priority;
    }

    // Assigned To filter
    if (query.assignedTo) {
      filter.assignedTo = query.assignedTo;
    }

    const total = await Lead.countDocuments(filter);
    const leads = await Lead.find(filter)
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    // Populate comments for each lead to support lead details pages
    const leadsWithComments = await Promise.all(
      leads.map(async (lead) => {
        const leadObj = lead.toObject({ virtuals: true });
        const comments = await Comment.find({ leadId: lead._id })
          .populate('userId', 'name email')
          .sort({ createdAt: -1 });
        
        // Format comments matching frontend expectations
        leadObj.comments = comments.map(c => ({
          id: c._id,
          leadId: c.leadId,
          userId: c.userId?._id || c.userId,
          userName: c.userId?.name || 'Unknown User',
          content: c.comment,
          createdAt: c.createdAt
        }));
        
        return leadObj;
      })
    );

    return {
      data: leadsWithComments,
      total
    };
  }

  async getLeadById(id) {
    const lead = await Lead.findById(id)
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email');
      
    if (!lead) {
      throw { statusCode: 404, message: 'Lead not found' };
    }

    const leadObj = lead.toObject({ virtuals: true });
    
    // Fetch and append comments
    const comments = await Comment.find({ leadId: lead._id })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
      
    leadObj.comments = comments.map(c => ({
      id: c._id,
      leadId: c.leadId,
      userId: c.userId?._id || c.userId,
      userName: c.userId?.name || 'Unknown User',
      content: c.comment,
      createdAt: c.createdAt
    }));

    return leadObj;
  }

  async updateLead(id, data, userId) {
    const lead = await Lead.findById(id);
    if (!lead) {
      throw { statusCode: 404, message: 'Lead not found' };
    }

    // Map company to companyName
    if (data.company && !data.companyName) {
      data.companyName = data.company;
    }

    // Track status history if status changed
    if (data.status && data.status !== lead.status) {
      await StatusHistory.create({
        leadId: lead._id,
        oldStatus: lead.status,
        newStatus: data.status,
        changedBy: userId
      });
    }

    // Update keys
    Object.keys(data).forEach((key) => {
      lead[key] = data[key];
    });

    await lead.save();
    return this.getLeadById(id);
  }

  async deleteLead(id) {
    const lead = await Lead.findById(id);
    if (!lead) {
      throw { statusCode: 404, message: 'Lead not found' };
    }

    await Lead.findByIdAndDelete(id);
    await Comment.deleteMany({ leadId: id });
    await StatusHistory.deleteMany({ leadId: id });
    return lead;
  }

  async changeStatus(id, status, userId) {
    const lead = await Lead.findById(id);
    if (!lead) {
      throw { statusCode: 404, message: 'Lead not found' };
    }

    const oldStatus = lead.status;
    if (oldStatus === status) {
      return this.getLeadById(id);
    }

    lead.status = status;
    await lead.save();

    await StatusHistory.create({
      leadId: lead._id,
      oldStatus,
      newStatus: status,
      changedBy: userId
    });

    return this.getLeadById(id);
  }

  // Comments implementation
  async getComments(leadId) {
    const comments = await Comment.find({ leadId })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    return comments.map(c => ({
      id: c._id,
      leadId: c.leadId,
      userId: c.userId?._id || c.userId,
      userName: c.userId?.name || 'Unknown User',
      content: c.comment,
      createdAt: c.createdAt
    }));
  }

  async addComment(leadId, data, userId) {
    const lead = await Lead.findById(leadId);
    if (!lead) {
      throw { statusCode: 404, message: 'Lead not found' };
    }

    const commentText = data.comment || data.content;

    const comment = await Comment.create({
      leadId,
      userId,
      comment: commentText
    });

    const populated = await Comment.findById(comment._id).populate('userId', 'name email');

    return {
      id: populated._id,
      leadId: populated.leadId,
      userId: populated.userId?._id,
      userName: populated.userId?.name || 'Unknown User',
      content: populated.comment,
      createdAt: populated.createdAt
    };
  }

  async deleteComment(id) {
    const comment = await Comment.findById(id);
    if (!comment) {
      throw { statusCode: 404, message: 'Comment not found' };
    }
    await Comment.findByIdAndDelete(id);
    return comment;
  }
}

module.exports = new LeadService();
