const Lead = require('../models/Lead');
const StatusHistory = require('../models/StatusHistory');

class DashboardService {
  async getStats() {
    // 1. Run the aggregation requested by user
    const aggregationResult = await Lead.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    // Map the status counts for user's format (case-insensitive)
    const statusCounts = {};
    aggregationResult.forEach(item => {
      if (item._id) {
        statusCounts[item._id.toLowerCase()] = item.count;
      }
    });

    const totalLeads = await Lead.countDocuments();
    
    // User's requested keys:
    // totalLeads, newLeads, inProgress, prospect, converted
    const userStats = {
      totalLeads,
      newLeads: (statusCounts['new'] || 0) + (statusCounts['new_upper'] || 0) + (statusCounts['new'] || 0), 
      inProgress: (statusCounts['in_progress'] || 0) + (statusCounts['contacted'] || 0) + (statusCounts['qualified'] || 0) + (statusCounts['proposal'] || 0),
      prospect: (statusCounts['prospect'] || 0),
      converted: (statusCounts['converted'] || 0) + (statusCounts['won'] || 0)
    };

    // Calculate frontend dashboard keys
    const leads = await Lead.find().populate('assignedTo', 'name email');
    
    const wonLeads = leads.filter(l => l.status === 'WON' || l.status === 'converted');
    const lostLeads = leads.filter(l => l.status === 'LOST');
    const activeLeads = leads.filter(l => !['WON', 'LOST', 'converted'].includes(l.status));

    const totalRevenue = wonLeads.reduce((sum, l) => sum + (l.value || 0), 0);
    const pipelineValue = activeLeads.reduce((sum, l) => sum + (l.value || 0), 0);
    
    const finishedDeals = wonLeads.length + lostLeads.length;
    const conversionRate = finishedDeals > 0 ? Math.round((wonLeads.length / finishedDeals) * 100) : 0;

    // Status distribution mapping
    const statuses = {
      NEW: { count: 0, value: 0 },
      CONTACTED: { count: 0, value: 0 },
      QUALIFIED: { count: 0, value: 0 },
      PROPOSAL: { count: 0, value: 0 },
      WON: { count: 0, value: 0 },
      LOST: { count: 0, value: 0 }
    };

    leads.forEach(l => {
      const statusKey = (l.status || '').toUpperCase();
      let mappedKey = statusKey;
      if (statusKey === 'NEW_UPPER') mappedKey = 'NEW';
      else if (statusKey === 'IN_PROGRESS') mappedKey = 'CONTACTED';
      else if (statusKey === 'PROSPECT') mappedKey = 'QUALIFIED';
      else if (statusKey === 'CONVERTED') mappedKey = 'WON';

      if (statuses[mappedKey]) {
        statuses[mappedKey].count++;
        statuses[mappedKey].value += l.value || 0;
      }
    });

    const statusDistribution = Object.entries(statuses).map(([status, data]) => ({
      status,
      count: data.count,
      value: data.value
    }));

    // Priority distribution mapping
    const priorities = {
      LOW: 0,
      MEDIUM: 0,
      HIGH: 0
    };
    leads.forEach(l => {
      const priorityKey = (l.priority || 'MEDIUM').toUpperCase();
      if (priorities[priorityKey] !== undefined) {
        priorities[priorityKey]++;
      }
    });

    const priorityDistribution = Object.entries(priorities).map(([priority, count]) => ({
      priority,
      count
    }));

    // Activity feed
    const statusHistories = await StatusHistory.find()
      .populate('leadId')
      .populate('changedBy', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    const recentActivity = statusHistories.map(sh => {
      const leadCompany = sh.leadId ? (sh.leadId.companyName || sh.leadId.name) : 'Unknown Lead';
      return {
        id: sh._id,
        type: sh.newStatus,
        message: `Lead "${leadCompany}" status was changed from ${sh.oldStatus} to ${sh.newStatus} by ${sh.changedBy?.name || 'System'}`,
        time: sh.createdAt
      };
    });

    // Fallback activity feed using recent leads
    if (recentActivity.length === 0) {
      leads.slice(0, 5).forEach(l => {
        let message = `Lead "${l.companyName || l.name}" was updated to status ${l.status}`;
        if (l.status === 'NEW' || l.status === 'new' || l.status === 'NEW_UPPER') {
          message = `New lead created for "${l.name}" from ${l.companyName}`;
        } else if (l.status === 'WON' || l.status === 'converted') {
          message = `Deal WON with "${l.companyName}" worth $${l.value?.toLocaleString()}`;
        }
        recentActivity.push({
          id: l._id,
          type: l.status,
          message,
          time: l.updatedAt || l.createdAt
        });
      });
    }

    return {
      // User's format keys
      totalLeads: userStats.totalLeads,
      newLeads: userStats.newLeads,
      inProgress: userStats.inProgress,
      prospect: userStats.prospect,
      converted: userStats.converted,
      
      // Frontend dashboard stats keys
      conversionRate,
      totalRevenue,
      activeLeads: activeLeads.length,
      pipelineValue,
      statusDistribution,
      priorityDistribution,
      recentActivity
    };
  }
}

module.exports = new DashboardService();
