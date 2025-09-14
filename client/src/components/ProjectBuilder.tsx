import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { GeneratedProjectModal } from "@/components/GeneratedProjectModal";

const availableFeatures = [
  "User Authentication",
  "Database & CRUD",
  "Payment Integration",
  "Admin Dashboard",
  "Dark Mode",
  "API Integration",
];

export function ProjectBuilder() {
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [features, setFeatures] = useState<string[]>(["User Authentication", "Database & CRUD", "Payment Integration", "Dark Mode"]);
  const [showModal, setShowModal] = useState(false);
  const [generatedProject, setGeneratedProject] = useState<any>(null);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createProjectMutation = useMutation({
    mutationFn: async (projectData: any) => {
      const response = await apiRequest("POST", "/api/projects", projectData);
      return response.json();
    },
    onSuccess: (project) => {
      toast({
        title: "Project Creation Started",
        description: "AI is now generating your SaaS application...",
      });
      setGeneratedProject(project);
      setShowModal(true);
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleFeatureToggle = (feature: string) => {
    setFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const handleGenerate = () => {
    if (!projectName.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a project name",
        variant: "destructive",
      });
      return;
    }

    if (!description.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a project description",
        variant: "destructive",
      });
      return;
    }

    createProjectMutation.mutate({
      name: projectName,
      description,
      features,
    });
  };

  return (
    <>
      <div className="flex-1 flex overflow-hidden">
        {/* Idea Input Panel */}
        <div className="w-1/2 border-r border-border flex flex-col">
          <div className="p-6 border-b border-border">
            <h3 className="font-space-grotesk text-lg font-semibold mb-2">Describe Your SaaS Idea</h3>
            <p className="text-sm text-muted-foreground">Tell the AI what you want to build. Be specific about features, target users, and functionality.</p>
          </div>
          
          <div className="flex-1 p-6 space-y-6">
            {/* Project Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Project Name</label>
              <input 
                type="text" 
                placeholder="e.g., TaskFlow Pro" 
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                data-testid="input-project-name"
              />
            </div>

            {/* Rich Text Editor for Idea Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Project Description</label>
              <div className="border border-border rounded-lg overflow-hidden">
                {/* Editor Toolbar */}
                <div className="bg-muted px-3 py-2 border-b border-border flex items-center space-x-2">
                  <button className="p-1 hover:bg-background rounded" data-testid="editor-bold">
                    <i className="fas fa-bold text-xs"></i>
                  </button>
                  <button className="p-1 hover:bg-background rounded" data-testid="editor-italic">
                    <i className="fas fa-italic text-xs"></i>
                  </button>
                  <button className="p-1 hover:bg-background rounded" data-testid="editor-list">
                    <i className="fas fa-list-ul text-xs"></i>
                  </button>
                  <button className="p-1 hover:bg-background rounded" data-testid="editor-numbered-list">
                    <i className="fas fa-list-ol text-xs"></i>
                  </button>
                  <div className="w-px h-4 bg-border"></div>
                  <button className="p-1 hover:bg-background rounded" data-testid="editor-link">
                    <i className="fas fa-link text-xs"></i>
                  </button>
                  <button className="p-1 hover:bg-background rounded" data-testid="editor-code">
                    <i className="fas fa-code text-xs"></i>
                  </button>
                </div>
                {/* Editor Content */}
                <textarea 
                  className="w-full h-48 p-4 bg-background resize-none focus:outline-none" 
                  placeholder="Build me a SaaS for managing freelance invoices with:

• User authentication and profiles
• Invoice creation and customization  
• Client management system
• Payment tracking with Stripe integration
• Dark mode support
• Mobile-responsive design
• Export to PDF functionality

Target users: Freelancers and small business owners who need to streamline their billing process..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  data-testid="textarea-description"
                />
              </div>
            </div>

            {/* Feature Checkboxes */}
            <div>
              <label className="block text-sm font-medium mb-3">Required Features</label>
              <div className="grid grid-cols-2 gap-3">
                {availableFeatures.map((feature) => (
                  <label key={feature} className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={features.includes(feature)}
                      onChange={() => handleFeatureToggle(feature)}
                      className="text-primary focus:ring-primary"
                      data-testid={`checkbox-${feature.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <span className="text-sm">{feature}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button 
              className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleGenerate}
              disabled={createProjectMutation.isPending}
              data-testid="button-generate"
            >
              {createProjectMutation.isPending ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-magic"></i>
                  <span>Generate SaaS Project</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Generation Progress Panel */}
        <div className="w-1/2 flex flex-col">
          <div className="p-6 border-b border-border">
            <h3 className="font-space-grotesk text-lg font-semibold mb-2">AI Generation Progress</h3>
            <p className="text-sm text-muted-foreground">Watch as AI builds your complete SaaS application</p>
          </div>

          <div className="flex-1 p-6 space-y-6">
            {/* Progress Steps */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  createProjectMutation.isSuccess ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  {createProjectMutation.isSuccess ? <i className="fas fa-check"></i> : '1'}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">Idea Analysis</h4>
                  <p className="text-sm text-muted-foreground">Parsing requirements and selecting tech stack</p>
                </div>
                <div className="text-sm text-muted-foreground">
                  {createProjectMutation.isSuccess ? '2.3s' : ''}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  createProjectMutation.isPending ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  2
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">Frontend Generation</h4>
                  <p className="text-sm text-muted-foreground">Creating React components and pages</p>
                  {createProjectMutation.isPending && (
                    <div className="mt-2 w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: '65%' }}></div>
                    </div>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  {createProjectMutation.isPending ? '45s' : '~45s'}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-muted-foreground">Backend Generation</h4>
                  <p className="text-sm text-muted-foreground">Setting up API routes and database</p>
                </div>
                <div className="text-sm text-muted-foreground">~30s</div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">
                  4
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-muted-foreground">Deployment</h4>
                  <p className="text-sm text-muted-foreground">Publishing to GitHub</p>
                </div>
                <div className="text-sm text-muted-foreground">~15s</div>
              </div>
            </div>

            {/* Live Generation Output */}
            <div className="space-y-4">
              <h4 className="font-medium">Live Output</h4>
              <div className="bg-card border border-border rounded-lg p-4 h-64 overflow-y-auto editor-scroll font-geist-mono text-sm">
                <div className="space-y-2">
                  {createProjectMutation.isPending ? (
                    <>
                      <div className="text-muted-foreground">
                        <span className="text-chart-1">[ANALYSIS]</span> Detected SaaS type: {projectName || 'Custom Application'}
                      </div>
                      <div className="text-muted-foreground">
                        <span className="text-chart-1">[ANALYSIS]</span> Tech stack: React + Node.js + PostgreSQL
                      </div>
                      <div className="text-muted-foreground animate-pulse">
                        <span className="text-chart-2">[FRONTEND]</span> Generating authentication pages...
                      </div>
                    </>
                  ) : createProjectMutation.isSuccess ? (
                    <>
                      <div className="text-muted-foreground">
                        <span className="text-chart-1">[ANALYSIS]</span> ✓ Analysis completed
                      </div>
                      <div className="text-primary">
                        <span className="text-chart-2">[FRONTEND]</span> ✓ Frontend generation started
                      </div>
                    </>
                  ) : (
                    <div className="text-muted-foreground">
                      Ready to generate your SaaS application...
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tech Stack Preview */}
            <div>
              <h4 className="font-medium mb-3">Selected Tech Stack</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-2 p-2 bg-muted rounded-lg">
                  <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                    <i className="fab fa-react text-primary-foreground text-xs"></i>
                  </div>
                  <span className="text-sm">React 18</span>
                </div>
                <div className="flex items-center space-x-2 p-2 bg-muted rounded-lg">
                  <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
                    <i className="fab fa-node-js text-white text-xs"></i>
                  </div>
                  <span className="text-sm">Node.js</span>
                </div>
                <div className="flex items-center space-x-2 p-2 bg-muted rounded-lg">
                  <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
                    <i className="fas fa-database text-white text-xs"></i>
                  </div>
                  <span className="text-sm">PostgreSQL</span>
                </div>
                <div className="flex items-center space-x-2 p-2 bg-muted rounded-lg">
                  <div className="w-6 h-6 bg-purple-500 rounded flex items-center justify-center">
                    <i className="fab fa-stripe text-white text-xs"></i>
                  </div>
                  <span className="text-sm">Stripe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && generatedProject && (
        <GeneratedProjectModal
          project={generatedProject}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
