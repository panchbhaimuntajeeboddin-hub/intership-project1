import {
  users,
  internships,
  savedInternships,
  appliedInternships,
  chatMessages,
  notifications,
  type User,
  type InsertUser,
  type Internship,
  type InsertInternship,
  type SavedInternship,
  type InsertSavedInternship,
  type AppliedInternship,
  type InsertAppliedInternship,
  type ChatMessage,
  type InsertChatMessage,
  type Notification,
  type InsertNotification,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User>;

  // Internship operations
  getInternships(): Promise<Internship[]>;
  getInternship(id: string): Promise<Internship | undefined>;
  createInternship(internship: InsertInternship): Promise<Internship>;
  searchInternships(query: string): Promise<Internship[]>;

  // Saved internships
  getSavedInternships(userId: string): Promise<(SavedInternship & { internship: Internship })[]>;
  saveInternship(data: InsertSavedInternship): Promise<SavedInternship>;
  unsaveInternship(userId: string, internshipId: string): Promise<void>;
  isSaved(userId: string, internshipId: string): Promise<boolean>;

  // Applied internships
  getAppliedInternships(userId: string): Promise<(AppliedInternship & { internship: Internship })[]>;
  applyToInternship(data: InsertAppliedInternship): Promise<AppliedInternship>;
  updateApplicationStatus(id: string, status: string): Promise<AppliedInternship>;
  hasApplied(userId: string, internshipId: string): Promise<boolean>;

  // Chat messages
  getChatHistory(userId: string): Promise<ChatMessage[]>;
  saveChatMessage(data: InsertChatMessage): Promise<ChatMessage>;

  // Notifications
  getNotifications(userId: string): Promise<Notification[]>;
  createNotification(data: InsertNotification): Promise<Notification>;
  markNotificationRead(id: string): Promise<void>;
  getUnreadCount(userId: string): Promise<number>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private internships: Map<string, Internship>;
  private savedInternships: Map<string, SavedInternship>;
  private appliedInternships: Map<string, AppliedInternship>;
  private chatMessages: Map<string, ChatMessage>;
  private notifications: Map<string, Notification>;

  constructor() {
    this.users = new Map();
    this.internships = new Map();
    this.savedInternships = new Map();
    this.appliedInternships = new Map();
    this.chatMessages = new Map();
    this.notifications = new Map();
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(userData: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...userData,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
      location: userData.location || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      phone: userData.phone || null,
      university: userData.university || null,
      degree: userData.degree || null,
      major: userData.major || null,
      expectedGraduation: userData.expectedGraduation || null,
      workMode: userData.workMode || null,
      interests: userData.interests || null,
      skills: userData.skills || null,
      profileComplete: userData.profileComplete || false,
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, userData: Partial<InsertUser>): Promise<User> {
    const existingUser = this.users.get(id);
    if (!existingUser) {
      throw new Error("User not found");
    }
    const updatedUser: User = {
      ...existingUser,
      ...userData,
      updatedAt: new Date(),
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Internship operations
  async getInternships(): Promise<Internship[]> {
    return Array.from(this.internships.values()).filter(i => i.isActive);
  }

  async getInternship(id: string): Promise<Internship | undefined> {
    return this.internships.get(id);
  }

  async createInternship(internshipData: InsertInternship): Promise<Internship> {
    const id = randomUUID();
    const internship: Internship = {
      ...internshipData,
      id,
      createdAt: new Date(),
      description: internshipData.description || null,
      requirements: internshipData.requirements || null,
      skills: internshipData.skills || null,
      location: internshipData.location || null,
      workMode: internshipData.workMode || null,
      duration: internshipData.duration || null,
      stipend: internshipData.stipend || null,
      category: internshipData.category || null,
      applicationDeadline: internshipData.applicationDeadline || null,
      isActive: internshipData.isActive !== undefined ? internshipData.isActive : true,
    };
    this.internships.set(id, internship);
    return internship;
  }

  async searchInternships(query: string): Promise<Internship[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.internships.values()).filter(internship =>
      internship.isActive &&
      (internship.title.toLowerCase().includes(lowercaseQuery) ||
       internship.company.toLowerCase().includes(lowercaseQuery) ||
       internship.description?.toLowerCase().includes(lowercaseQuery) ||
       internship.skills?.some(skill => skill.toLowerCase().includes(lowercaseQuery)))
    );
  }

  // Saved internships
  async getSavedInternships(userId: string): Promise<(SavedInternship & { internship: Internship })[]> {
    const saved = Array.from(this.savedInternships.values()).filter(s => s.userId === userId);
    return saved.map(s => ({
      ...s,
      internship: this.internships.get(s.internshipId)!
    })).filter(s => s.internship);
  }

  async saveInternship(data: InsertSavedInternship): Promise<SavedInternship> {
    const id = randomUUID();
    const saved: SavedInternship = {
      ...data,
      id,
      createdAt: new Date(),
    };
    this.savedInternships.set(id, saved);
    return saved;
  }

  async unsaveInternship(userId: string, internshipId: string): Promise<void> {
    const saved = Array.from(this.savedInternships.entries()).find(
      ([, s]) => s.userId === userId && s.internshipId === internshipId
    );
    if (saved) {
      this.savedInternships.delete(saved[0]);
    }
  }

  async isSaved(userId: string, internshipId: string): Promise<boolean> {
    return Array.from(this.savedInternships.values()).some(
      s => s.userId === userId && s.internshipId === internshipId
    );
  }

  // Applied internships
  async getAppliedInternships(userId: string): Promise<(AppliedInternship & { internship: Internship })[]> {
    const applied = Array.from(this.appliedInternships.values()).filter(a => a.userId === userId);
    return applied.map(a => ({
      ...a,
      internship: this.internships.get(a.internshipId)!
    })).filter(a => a.internship);
  }

  async applyToInternship(data: InsertAppliedInternship): Promise<AppliedInternship> {
    const id = randomUUID();
    const applied: AppliedInternship = {
      ...data,
      id,
      appliedAt: new Date(),
      updatedAt: new Date(),
      status: data.status || null,
    };
    this.appliedInternships.set(id, applied);
    return applied;
  }

  async updateApplicationStatus(id: string, status: string): Promise<AppliedInternship> {
    const application = this.appliedInternships.get(id);
    if (!application) {
      throw new Error("Application not found");
    }
    const updated: AppliedInternship = {
      ...application,
      status,
      updatedAt: new Date(),
    };
    this.appliedInternships.set(id, updated);
    return updated;
  }

  async hasApplied(userId: string, internshipId: string): Promise<boolean> {
    return Array.from(this.appliedInternships.values()).some(
      a => a.userId === userId && a.internshipId === internshipId
    );
  }

  // Chat messages
  async getChatHistory(userId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(m => m.userId === userId)
      .sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
  }

  async saveChatMessage(data: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...data,
      id,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  // Notifications
  async getNotifications(userId: string): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter(n => n.userId === userId)
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async createNotification(data: InsertNotification): Promise<Notification> {
    const id = randomUUID();
    const notification: Notification = {
      ...data,
      id,
      createdAt: new Date(),
      type: data.type || null,
      isRead: data.isRead !== undefined ? data.isRead : false,
    };
    this.notifications.set(id, notification);
    return notification;
  }

  async markNotificationRead(id: string): Promise<void> {
    const notification = this.notifications.get(id);
    if (notification) {
      this.notifications.set(id, { ...notification, isRead: true });
    }
  }

  async getUnreadCount(userId: string): Promise<number> {
    return Array.from(this.notifications.values()).filter(
      n => n.userId === userId && !n.isRead
    ).length;
  }
}

export const storage = new MemStorage();
