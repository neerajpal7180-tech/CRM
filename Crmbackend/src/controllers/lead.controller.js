const leadService = require('../services/lead.service');
const { successResponse } = require('../utils/apiResponse');

const formatLead = (lead) => {
  const leadObj = lead.toObject ? lead.toObject({ virtuals: true }) : lead;
  leadObj.id = leadObj._id;
  if (leadObj.createdBy && leadObj.createdBy._id) {
    leadObj.createdByName = leadObj.createdBy.name;
    leadObj.createdBy = leadObj.createdBy._id;
  }
  if (leadObj.assignedTo) {
    leadObj.assignedToName = leadObj.assignedTo.name || '';
    leadObj.assignedTo = leadObj.assignedTo._id || leadObj.assignedTo;
  } else {
    leadObj.assignedToName = 'Unassigned';
  }
  return leadObj;
};

const createLead = async (req, res, next) => {
  try {
    const lead = await leadService.createLead(req.body, req.user._id);
    return successResponse(res, 'Lead created successfully', formatLead(lead), 201);
  } catch (error) {
    next(error);
  }
};

const getLeads = async (req, res, next) => {
  try {
    const { data, total } = await leadService.getLeads(req.query);
    const formattedLeads = data.map(lead => {
      lead.id = lead._id;
      if (lead.createdBy && lead.createdBy._id) {
        lead.createdByName = lead.createdBy.name;
        lead.createdBy = lead.createdBy._id;
      }
      if (lead.assignedTo) {
        lead.assignedToName = lead.assignedTo.name || '';
        lead.assignedTo = lead.assignedTo._id || lead.assignedTo;
      } else {
        lead.assignedToName = 'Unassigned';
      }
      return lead;
    });

    return successResponse(res, 'Leads fetched successfully', {
      data: formattedLeads,
      total
    });
  } catch (error) {
    next(error);
  }
};

const getLeadById = async (req, res, next) => {
  try {
    const lead = await leadService.getLeadById(req.params.id);
    lead.id = lead._id;
    if (lead.createdBy && lead.createdBy._id) {
      lead.createdByName = lead.createdBy.name;
      lead.createdBy = lead.createdBy._id;
    }
    if (lead.assignedTo) {
      lead.assignedToName = lead.assignedTo.name || '';
      lead.assignedTo = lead.assignedTo._id || lead.assignedTo;
    } else {
      lead.assignedToName = 'Unassigned';
    }
    return successResponse(res, 'Lead fetched successfully', lead);
  } catch (error) {
    next(error);
  }
};

const updateLead = async (req, res, next) => {
  try {
    const lead = await leadService.updateLead(req.params.id, req.body, req.user._id);
    return successResponse(res, 'Lead updated successfully', formatLead(lead));
  } catch (error) {
    next(error);
  }
};

const deleteLead = async (req, res, next) => {
  try {
    await leadService.deleteLead(req.params.id);
    return successResponse(res, 'Lead deleted successfully', {});
  } catch (error) {
    next(error);
  }
};

const changeStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const lead = await leadService.changeStatus(req.params.id, status, req.user._id);
    return successResponse(res, 'Lead status updated successfully', formatLead(lead));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
  changeStatus
};
