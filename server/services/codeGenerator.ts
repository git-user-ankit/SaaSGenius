import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export interface ProjectRequirements {
  name: string;
  description: string;
  features: string[];
  techStack?: string[];
}

export interface GeneratedCode {
  frontend: {
    files: Record<string, string>;
    structure: string[];
  };
  backend: {
    files: Record<string, string>;
    structure: string[];
  };
  techStack: string[];
  deploymentConfig: {
    vercel: any;
    railway: any;
  };
}

export class CodeGenerator {
  async analyzeIdea(requirements: ProjectRequirements): Promise<{
    features: string[];
    techStack: string[];
    complexity: 'simple' | 'medium' | 'complex';
  }> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are an expert software architect. Analyze SaaS project requirements and recommend the optimal tech stack and feature breakdown. Respond with JSON in this format: { 'features': string[], 'techStack': string[], 'complexity': 'simple' | 'medium' | 'complex' }"
          },
          {
            role: "user",
            content: `Project: ${requirements.name}\nDescription: ${requirements.description}\nRequested Features: ${requirements.features.join(', ')}`
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        features: result.features || requirements.features,
        techStack: result.techStack || ['React', 'Node.js', 'PostgreSQL'],
        complexity: result.complexity || 'medium'
      };
    } catch (error) {
      throw new Error("Failed to analyze project idea: " + (error as Error).message);
    }
  }

  async generateFrontend(requirements: ProjectRequirements, analysis: any): Promise<{
    files: Record<string, string>;
    structure: string[];
  }> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: `You are an expert React developer. Generate a complete React frontend for a SaaS application. Create production-ready code with proper component structure, routing, authentication, and styling using Tailwind CSS.

Include these essential files:
- App.js/tsx with routing
- Authentication components (Login, Signup)
- Dashboard component
- Main feature components based on requirements
- Layout components
- Utility functions
- Tailwind config

Respond with JSON in this format:
{
  "files": {
    "src/App.tsx": "code content...",
    "src/components/Dashboard.tsx": "code content...",
    ...
  },
  "structure": ["src/", "src/components/", "src/pages/", ...]
}`
          },
          {
            role: "user",
            content: `Generate React frontend for:
Project: ${requirements.name}
Description: ${requirements.description}
Features: ${requirements.features.join(', ')}
Tech Stack: ${analysis.techStack.join(', ')}`
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        files: result.files || {},
        structure: result.structure || []
      };
    } catch (error) {
      throw new Error("Failed to generate frontend: " + (error as Error).message);
    }
  }

  async generateBackend(requirements: ProjectRequirements, analysis: any): Promise<{
    files: Record<string, string>;
    structure: string[];
  }> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: `You are an expert Node.js backend developer. Generate a complete Express.js backend for a SaaS application with proper API routes, authentication, database models, and middleware.

Include these essential files:
- server.js main entry point
- Routes for authentication, main features
- Database models/schemas
- Middleware for auth, validation
- Environment config
- Package.json with dependencies

Respond with JSON in this format:
{
  "files": {
    "server.js": "code content...",
    "routes/auth.js": "code content...",
    "models/User.js": "code content...",
    ...
  },
  "structure": ["routes/", "models/", "middleware/", ...]
}`
          },
          {
            role: "user",
            content: `Generate Node.js backend for:
Project: ${requirements.name}
Description: ${requirements.description}
Features: ${requirements.features.join(', ')}
Tech Stack: ${analysis.techStack.join(', ')}`
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        files: result.files || {},
        structure: result.structure || []
      };
    } catch (error) {
      throw new Error("Failed to generate backend: " + (error as Error).message);
    }
  }

  async generateDeploymentConfig(projectName: string, techStack: string[]): Promise<{
    vercel: any;
    railway: any;
  }> {
    return {
      vercel: {
        "version": 2,
        "builds": [
          {
            "src": "package.json",
            "use": "@vercel/static-build"
          }
        ],
        "routes": [
          {
            "src": "/(.*)",
            "dest": "/index.html"
          }
        ]
      },
      railway: {
        "build": {
          "builder": "NIXPACKS"
        },
        "deploy": {
          "startCommand": "npm start",
          "healthcheckPath": "/api/health"
        }
      }
    };
  }
}
