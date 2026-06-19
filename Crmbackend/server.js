require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 5000;

// Connect to Database and then start the Express server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`API Docs available at http://localhost:${PORT}/api/docs`);
  });
}).catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
