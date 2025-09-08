import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  loginSchema, 
  registerSchema, 
  profileUpdateSchema,
  insertChatMessageSchema,
  insertSavedInternshipSchema,
  insertAppliedInternshipSchema,
  insertNotificationSchema
} from "@shared/schema";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { getChatResponse, analyzeProfileForRecommendations } from "./services/openai";
import { recommendationEngine } from "./services/recommendations";
import { csvProcessor } from "./services/csvProcessor";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

interface AuthRequest extends Express.Request {
  userId?: string;
}

const authenticateToken = async (req: AuthRequest, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Load initial internship data
  await csvProcessor.loadInternshipsFromJSON();

  // Auth routes
  app.post('/api/auth/register', async (req: any, res: any) => {
    try {
      const validatedData = registerSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists with this email' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);
      
      // Create user
      const user = await storage.createUser({
        ...validatedData,
        password: hashedPassword,
        profileComplete: false,
      });

      // Generate token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

      res.status(201).json({
        message: 'User created successfully',
        token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          profileComplete: user.profileComplete,
        }
      });
    } catch (error: any) {
      console.error('Registration error:', error);
      res.status(400).json({ message: error.message || 'Registration failed' });
    }
  });

  app.post('/api/auth/login', async (req: any, res: any) => {
    try {
      const validatedData = loginSchema.parse(req.body);
      
      // Find user
      const user = await storage.getUserByEmail(validatedData.email);
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(validatedData.password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Generate token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          profileComplete: user.profileComplete,
        }
      });
    } catch (error: any) {
      console.error('Login error:', error);
      res.status(400).json({ message: error.message || 'Login failed' });
    }
  });

  app.get('/api/auth/me', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        location: user.location,
        university: user.university,
        degree: user.degree,
        major: user.major,
        expectedGraduation: user.expectedGraduation,
        workMode: user.workMode,
        interests: user.interests,
        skills: user.skills,
        profileComplete: user.profileComplete,
      });
    } catch (error) {
      console.error('Get user error:', error);
      res.status(500).json({ message: 'Failed to fetch user data' });
    }
  });

  // Profile routes
  app.put('/api/profile', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const validatedData = profileUpdateSchema.parse(req.body);
      
      const updatedUser = await storage.updateUser(req.userId!, {
        ...validatedData,
        profileComplete: true,
      });

      // Create welcome notification
      await storage.createNotification({
        userId: req.userId!,
        title: 'Profile Complete!',
        message: 'Your profile has been completed. You can now receive personalized internship recommendations.',
        type: 'success'
      });

      res.json({
        message: 'Profile updated successfully',
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          profileComplete: updatedUser.profileComplete,
        }
      });
    } catch (error: any) {
      console.error('Profile update error:', error);
      res.status(400).json({ message: error.message || 'Profile update failed' });
    }
  });

  // Internship routes
  app.get('/api/internships', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const internships = await storage.getInternships();
      res.json(internships);
    } catch (error) {
      console.error('Get internships error:', error);
      res.status(500).json({ message: 'Failed to fetch internships' });
    }
  });

  app.get('/api/internships/search', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: 'Search query required' });
      }

      const internships = await storage.searchInternships(query);
      res.json(internships);
    } catch (error) {
      console.error('Search internships error:', error);
      res.status(500).json({ message: 'Failed to search internships' });
    }
  });

  app.get('/api/internships/recommendations', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const user = await storage.getUser(req.userId!);
      if (!user || !user.profileComplete) {
        return res.status(400).json({ message: 'Complete your profile to get recommendations' });
      }

      const internships = await storage.getInternships();
      const recommendations = recommendationEngine.getRecommendations(user, internships, 6);

      res.json(recommendations);
    } catch (error) {
      console.error('Get recommendations error:', error);
      res.status(500).json({ message: 'Failed to fetch recommendations' });
    }
  });

  // Saved internships routes
  app.get('/api/saved-internships', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const savedInternships = await storage.getSavedInternships(req.userId!);
      res.json(savedInternships);
    } catch (error) {
      console.error('Get saved internships error:', error);
      res.status(500).json({ message: 'Failed to fetch saved internships' });
    }
  });

  app.post('/api/saved-internships', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const validatedData = insertSavedInternshipSchema.parse({
        userId: req.userId!,
        internshipId: req.body.internshipId
      });

      // Check if already saved
      const isSaved = await storage.isSaved(req.userId!, validatedData.internshipId);
      if (isSaved) {
        return res.status(400).json({ message: 'Internship already saved' });
      }

      const saved = await storage.saveInternship(validatedData);
      res.status(201).json(saved);
    } catch (error: any) {
      console.error('Save internship error:', error);
      res.status(400).json({ message: error.message || 'Failed to save internship' });
    }
  });

  app.delete('/api/saved-internships/:internshipId', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      await storage.unsaveInternship(req.userId!, req.params.internshipId);
      res.json({ message: 'Internship unsaved successfully' });
    } catch (error) {
      console.error('Unsave internship error:', error);
      res.status(500).json({ message: 'Failed to unsave internship' });
    }
  });

  // Applied internships routes
  app.get('/api/applied-internships', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const appliedInternships = await storage.getAppliedInternships(req.userId!);
      res.json(appliedInternships);
    } catch (error) {
      console.error('Get applied internships error:', error);
      res.status(500).json({ message: 'Failed to fetch applied internships' });
    }
  });

  app.post('/api/applied-internships', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const validatedData = insertAppliedInternshipSchema.parse({
        userId: req.userId!,
        internshipId: req.body.internshipId,
        status: 'pending'
      });

      // Check if already applied
      const hasApplied = await storage.hasApplied(req.userId!, validatedData.internshipId);
      if (hasApplied) {
        return res.status(400).json({ message: 'Already applied to this internship' });
      }

      const application = await storage.applyToInternship(validatedData);

      // Create notification
      await storage.createNotification({
        userId: req.userId!,
        title: 'Application Submitted',
        message: 'Your internship application has been submitted successfully.',
        type: 'success'
      });

      res.status(201).json(application);
    } catch (error: any) {
      console.error('Apply to internship error:', error);
      res.status(400).json({ message: error.message || 'Failed to apply to internship' });
    }
  });

  // Chat routes
  app.get('/api/chat/history', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const chatHistory = await storage.getChatHistory(req.userId!);
      res.json(chatHistory);
    } catch (error) {
      console.error('Get chat history error:', error);
      res.status(500).json({ message: 'Failed to fetch chat history' });
    }
  });

  app.post('/api/chat/message', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ message: 'Message is required' });
      }

      // Get AI response
      const aiResponse = await getChatResponse(message, req.userId!);

      // Save to chat history
      const chatMessage = await storage.saveChatMessage({
        userId: req.userId!,
        message,
        response: aiResponse.message
      });

      res.json({
        id: chatMessage.id,
        message: chatMessage.message,
        response: chatMessage.response,
        createdAt: chatMessage.createdAt,
        error: aiResponse.error
      });
    } catch (error) {
      console.error('Chat message error:', error);
      res.status(500).json({ message: 'Failed to process chat message' });
    }
  });

  // Notifications routes
  app.get('/api/notifications', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const notifications = await storage.getNotifications(req.userId!);
      res.json(notifications);
    } catch (error) {
      console.error('Get notifications error:', error);
      res.status(500).json({ message: 'Failed to fetch notifications' });
    }
  });

  app.put('/api/notifications/:id/read', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      await storage.markNotificationRead(req.params.id);
      res.json({ message: 'Notification marked as read' });
    } catch (error) {
      console.error('Mark notification read error:', error);
      res.status(500).json({ message: 'Failed to mark notification as read' });
    }
  });

  app.get('/api/notifications/unread-count', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const count = await storage.getUnreadCount(req.userId!);
      res.json({ count });
    } catch (error) {
      console.error('Get unread count error:', error);
      res.status(500).json({ message: 'Failed to fetch unread count' });
    }
  });

  // Dashboard stats
  app.get('/api/dashboard/stats', authenticateToken, async (req: AuthRequest, res: any) => {
    try {
      const [saved, applied] = await Promise.all([
        storage.getSavedInternships(req.userId!),
        storage.getAppliedInternships(req.userId!)
      ]);

      const interviews = applied.filter(a => a.status === 'interview').length;
      const offers = applied.filter(a => a.status === 'accepted').length;

      res.json({
        saved: saved.length,
        applied: applied.length,
        interviews,
        offers
      });
    } catch (error) {
      console.error('Get dashboard stats error:', error);
      res.status(500).json({ message: 'Failed to fetch dashboard stats' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
