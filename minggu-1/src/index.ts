import dotenv from 'dotenv';
import app from './app.js';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Start server
app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('📚 PERPUSTAKAAN API - FINAL MINGGU 1');
  console.log('='.repeat(60));
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 Environment : ${NODE_ENV}`);
  console.log(`📅 Started at  : ${new Date().toLocaleString()}`);
  console.log(`🔗 API URL     : http://localhost:${PORT}`);
  console.log('='.repeat(60));

  console.log('📌 Available Endpoints:');
  console.log(`   GET    /                  - API Information`);
  console.log(`   GET    /health            - Health Check`);
  
  console.log('--- BOOKS ---');
  console.log(`   GET    /api/books         - Get all books`);
  console.log(`   GET    /api/books/:id     - Get book by ID`);
  console.log(`   POST   /api/books         - Create a new book`);
  console.log(`   PUT    /api/books/:id     - Update book`);
  console.log(`   DELETE /api/books/:id     - Delete book`);

  console.log('--- MEMBERS ---');
  console.log(`   GET    /api/members       - Get all members`);
  console.log(`   GET    /api/members/:id   - Get member by ID`);
  console.log(`   POST   /api/members       - Create member`);
  console.log(`   PUT    /api/members/:id   - Update member`);
  console.log(`   DELETE /api/members/:id   - Delete member`);

  console.log('='.repeat(60));
});
