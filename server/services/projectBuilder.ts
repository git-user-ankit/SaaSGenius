import { CodeGenerator } from './codeGenerator';
import { getUncachableGitHubClient } from '../githubClient';
import { storage } from '../storage';
import { Project } from '@shared/schema';

export interface BuildProgress {
  step: 'analysis' | 'frontend' | 'backend' | 'deployment';
  progress: number;
  message: string;
  timestamp: Date;
}

export class ProjectBuilder {
  private codeGenerator: CodeGenerator;

  constructor() {
    this.codeGenerator = new CodeGenerator();
  }

  async buildProject(
    projectId: string,
    requirements: any,
    onProgress?: (progress: BuildProgress) => void
  ): Promise<Project> {
    try {
      // Step 1: Analysis
      onProgress?.({
        step: 'analysis',
        progress: 0,
        message: 'Analyzing project requirements...',
        timestamp: new Date()
      });

      const analysis = await this.codeGenerator.analyzeIdea(requirements);
      
      await storage.updateProject(projectId, {
        techStack: analysis.techStack,
        features: analysis.features,
        generationLog: 'Analysis completed'
      });

      onProgress?.({
        step: 'analysis',
        progress: 100,
        message: 'Analysis completed',
        timestamp: new Date()
      });

      // Step 2: Frontend Generation
      onProgress?.({
        step: 'frontend',
        progress: 0,
        message: 'Generating React frontend...',
        timestamp: new Date()
      });

      const frontend = await this.codeGenerator.generateFrontend(requirements, analysis);

      onProgress?.({
        step: 'frontend',
        progress: 100,
        message: `Generated ${Object.keys(frontend.files).length} frontend files`,
        timestamp: new Date()
      });

      // Step 3: Backend Generation
      onProgress?.({
        step: 'backend',
        progress: 0,
        message: 'Generating Node.js backend...',
        timestamp: new Date()
      });

      const backend = await this.codeGenerator.generateBackend(requirements, analysis);

      onProgress?.({
        step: 'backend',
        progress: 100,
        message: `Generated ${Object.keys(backend.files).length} backend files`,
        timestamp: new Date()
      });

      // Step 4: GitHub Repository Creation
      onProgress?.({
        step: 'deployment',
        progress: 0,
        message: 'Creating GitHub repository...',
        timestamp: new Date()
      });

      const githubUrl = await this.createGitHubRepository(
        requirements.name,
        frontend.files,
        backend.files
      );

      // Step 5: Update project with completion
      const updatedProject = await storage.updateProject(projectId, {
        status: 'completed',
        githubUrl,
        generationCompleted: new Date(),
        generationLog: 'Project generation completed successfully'
      });

      onProgress?.({
        step: 'deployment',
        progress: 100,
        message: 'Project completed successfully',
        timestamp: new Date()
      });

      return updatedProject;

    } catch (error) {
      await storage.updateProject(projectId, {
        status: 'failed',
        generationLog: `Generation failed: ${(error as Error).message}`
      });
      throw error;
    }
  }

  private async createGitHubRepository(
    projectName: string,
    frontendFiles: Record<string, string>,
    backendFiles: Record<string, string>
  ): Promise<string> {
    try {
      const github = await getUncachableGitHubClient();
      
      // Create repository
      const repoName = projectName.toLowerCase().replace(/[^a-z0-9]/g, '-');
      const { data: repo } = await github.rest.repos.createForAuthenticatedUser({
        name: repoName,
        description: `Generated SaaS project: ${projectName}`,
        private: false,
        auto_init: true
      });

      // Create frontend files
      for (const [filePath, content] of Object.entries(frontendFiles)) {
        await github.rest.repos.createOrUpdateFileContents({
          owner: repo.owner.login,
          repo: repo.name,
          path: `frontend/${filePath}`,
          message: `Add frontend file: ${filePath}`,
          content: Buffer.from(content).toString('base64')
        });
      }

      // Create backend files
      for (const [filePath, content] of Object.entries(backendFiles)) {
        await github.rest.repos.createOrUpdateFileContents({
          owner: repo.owner.login,
          repo: repo.name,
          path: `backend/${filePath}`,
          message: `Add backend file: ${filePath}`,
          content: Buffer.from(content).toString('base64')
        });
      }

      // Create README
      const readme = `# ${projectName}

Generated SaaS application with AI-powered code generation.

## Structure
- \`frontend/\` - React frontend application
- \`backend/\` - Node.js/Express backend API

## Getting Started

### Frontend
\`\`\`bash
cd frontend
npm install
npm start
\`\`\`

### Backend
\`\`\`bash
cd backend
npm install
npm start
\`\`\`

## Environment Variables
Check the respective frontend and backend directories for required environment variables.
`;

      await github.rest.repos.createOrUpdateFileContents({
        owner: repo.owner.login,
        repo: repo.name,
        path: 'README.md',
        message: 'Add project README',
        content: Buffer.from(readme).toString('base64')
      });

      return repo.html_url;

    } catch (error) {
      throw new Error(`Failed to create GitHub repository: ${(error as Error).message}`);
    }
  }
}
