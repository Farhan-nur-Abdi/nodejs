import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/mongo.js';

// Import routes
import userRoutes from './router/user.router.js';
import teacherRoutes from './router/teacherRouter.js';
import studentRoutes from './router/studentRouter.js';
import subjectRoutes from './router/subjectRouter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Connect to MongoDB
connectDB().catch(err => {
  console.error('Failed to connect to MongoDB:', err);
  process.exit(1);
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/subjects', subjectRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'School API is running',
    endpoints: {
      users: '/api/users',
      teachers: '/api/teachers',
      students: '/api/students',
      subjects: '/api/subjects'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});