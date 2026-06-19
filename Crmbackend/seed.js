require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Lead = require('./src/models/Lead');
const Comment = require('./src/models/Comment');
const StatusHistory = require('./src/models/StatusHistory');
const RefreshToken = require('./src/models/RefreshToken');
const ROLES = require('./src/constants/roles');
const LEAD_STATUS = require('./src/constants/leadStatus');

const seedDatabase = async () => {
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Database connected successfully.');

    // 1. Clear existing collection records
    console.log('Clearing old collections...');
    await User.deleteMany({});
    await Lead.deleteMany({});
    await Comment.deleteMany({});
    await StatusHistory.deleteMany({});
    await RefreshToken.deleteMany({});
    console.log('Old collections cleared.');

    // 2. Create seed users
    console.log('Creating seed users...');
    const adminUser = await User.create({
      name: 'Sarah Connor',
      email: 'admin@example.com',
      password: 'admin123', // Will be hashed by pre-save hook
      role: ROLES.ADMIN_UPPER,
      isActive: true
    });

    const managerUser = await User.create({
      name: 'John Doe',
      email: 'manager@example.com',
      password: 'manager123',
      role: ROLES.MANAGER_UPPER,
      isActive: true
    });

    const salesUser = await User.create({
      name: 'Jane Smith',
      email: 'sales@example.com',
      password: 'sales123',
      role: ROLES.SALES_UPPER,
      isActive: true
    });

    console.log('Users created:');
    console.log(`- Admin: admin@example.com (admin123)`);
    console.log(`- Manager: manager@example.com (manager123)`);
    console.log(`- Sales: sales@example.com (sales123)`);

    // 3. Create seed leads
    console.log('Creating seed leads...');
    const lead1 = await Lead.create({
      name: 'Bruce Wayne',
      email: 'bruce@wayneenterprise.com',
      phone: '555-0199',
      companyName: 'Wayne Enterprises',
      source: 'Website',
      status: LEAD_STATUS.PROPOSAL,
      priority: 'HIGH',
      value: 45000,
      notes: 'Interested in enterprise cloud infrastructure.',
      createdBy: adminUser._id,
      assignedTo: salesUser._id
    });

    const lead2 = await Lead.create({
      name: 'Clark Kent',
      email: 'clark@dailyplanet.com',
      phone: '555-0144',
      companyName: 'Daily Planet',
      source: 'Referral',
      status: LEAD_STATUS.CONTACTED,
      priority: 'MEDIUM',
      value: 12000,
      notes: 'Initial discussion completed.',
      createdBy: managerUser._id,
      assignedTo: managerUser._id
    });

    const lead3 = await Lead.create({
      name: 'Tony Stark',
      email: 'tony@starkindustries.com',
      phone: '555-3000',
      companyName: 'Stark Industries',
      source: 'Partnership',
      status: LEAD_STATUS.WON,
      priority: 'HIGH',
      value: 150000,
      notes: 'Contract signed. Ready to onboard.',
      createdBy: adminUser._id,
      assignedTo: adminUser._id
    });

    const lead4 = await Lead.create({
      name: 'Peter Parker',
      email: 'peter@midtownhigh.edu',
      phone: '555-0177',
      companyName: 'Freelance Photography',
      source: 'Web Search',
      status: LEAD_STATUS.NEW,
      priority: 'LOW',
      value: 1500,
      notes: 'Inquired through web form.',
      createdBy: salesUser._id,
      assignedTo: salesUser._id
    });

    const lead5 = await Lead.create({
      name: 'Lex Luthor',
      email: 'lex@lexcorp.com',
      phone: '555-0666',
      companyName: 'LexCorp',
      source: 'Cold Outreach',
      status: LEAD_STATUS.LOST,
      priority: 'HIGH',
      value: 85000,
      notes: 'Budget constraints.',
      createdBy: managerUser._id,
      assignedTo: managerUser._id
    });

    console.log('Leads created successfully.');

    // 4. Create comments
    console.log('Adding comments...');
    await Comment.create({
      leadId: lead1._id,
      userId: salesUser._id,
      comment: 'Had a call with Bruce. He is interested in our enterprise tier package.'
    });

    await Comment.create({
      leadId: lead3._id,
      userId: adminUser._id,
      comment: 'Deal closed successfully! Invoicing is complete.'
    });

    await Comment.create({
      leadId: lead5._id,
      userId: managerUser._id,
      comment: 'Declined our proposal due to pricing constraints.'
    });

    console.log('Comments added successfully.');

    // 5. Create StatusHistory logs
    console.log('Logging status histories...');
    await StatusHistory.create({
      leadId: lead1._id,
      oldStatus: LEAD_STATUS.NEW,
      newStatus: LEAD_STATUS.PROPOSAL,
      changedBy: salesUser._id
    });

    await StatusHistory.create({
      leadId: lead3._id,
      oldStatus: LEAD_STATUS.NEW,
      newStatus: LEAD_STATUS.WON,
      changedBy: adminUser._id
    });

    await StatusHistory.create({
      leadId: lead5._id,
      oldStatus: LEAD_STATUS.NEW,
      newStatus: LEAD_STATUS.LOST,
      changedBy: managerUser._id
    });

    console.log('Status histories logged.');

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed with error:', error);
    process.exit(1);
  }
};

seedDatabase();
