import {
  users,
  projects,
  templates,
  type User,
  type UpsertUser,
  type Project,
  type InsertProject,
  type Template,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, count } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Project operations
  createProject(userId: string, project: InsertProject): Promise<Project>;
  getProject(id: string): Promise<Project | undefined>;
  getUserProjects(userId: string): Promise<Project[]>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project>;
  deleteProject(id: string): Promise<void>;
  
  // Template operations
  getTemplates(): Promise<Template[]>;
  getTemplatesByCategory(category: string): Promise<Template[]>;
  getTemplate(id: string): Promise<Template | undefined>;
  
  // Stats operations
  getUserStats(userId: string): Promise<{
    totalProjects: number;
    liveDeployments: number;
    githubRepos: number;
    avgGenerationTime: string;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Project operations
  async createProject(userId: string, project: InsertProject): Promise<Project> {
    const [newProject] = await db
      .insert(projects)
      .values({
        userId,
        name: project.name,
        description: project.description,
        features: project.features || [],
        techStack: project.techStack || [],
        status: 'generating' as any,
        generationStarted: new Date(),
      })
      .returning();
    return newProject;
  }

  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async getUserProjects(userId: string): Promise<Project[]> {
    return await db
      .select()
      .from(projects)
      .where(eq(projects.userId, userId))
      .orderBy(desc(projects.createdAt));
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    const [updatedProject] = await db
      .update(projects)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();
    return updatedProject;
  }

  async deleteProject(id: string): Promise<void> {
    await db.delete(projects).where(eq(projects.id, id));
  }

  // Template operations
  async getTemplates(): Promise<Template[]> {
    return await db
      .select()
      .from(templates)
      .orderBy(desc(templates.downloadCount));
  }

  async getTemplatesByCategory(category: string): Promise<Template[]> {
    return await db
      .select()
      .from(templates)
      .where(eq(templates.category, category as any))
      .orderBy(desc(templates.downloadCount));
  }

  async getTemplate(id: string): Promise<Template | undefined> {
    const [template] = await db.select().from(templates).where(eq(templates.id, id));
    return template;
  }

  // Stats operations
  async getUserStats(userId: string): Promise<{
    totalProjects: number;
    liveDeployments: number;
    githubRepos: number;
    avgGenerationTime: string;
  }> {
    const userProjects = await db
      .select()
      .from(projects)
      .where(eq(projects.userId, userId));

    const totalProjects = userProjects.length;
    const liveDeployments = userProjects.filter(p => p.status === 'deployed').length;
    const githubRepos = userProjects.filter(p => p.githubUrl).length;

    // Calculate average generation time
    const completedProjects = userProjects.filter(
      p => p.generationStarted && p.generationCompleted
    );
    
    let avgGenerationTime = '0m';
    if (completedProjects.length > 0) {
      const totalTime = completedProjects.reduce((acc, p) => {
        const start = p.generationStarted!.getTime();
        const end = p.generationCompleted!.getTime();
        return acc + (end - start);
      }, 0);
      const avgMs = totalTime / completedProjects.length;
      const avgMinutes = Math.round(avgMs / (1000 * 60) * 10) / 10;
      avgGenerationTime = `${avgMinutes}m`;
    }

    return {
      totalProjects,
      liveDeployments,
      githubRepos,
      avgGenerationTime,
    };
  }
}

export const storage = new DatabaseStorage();
