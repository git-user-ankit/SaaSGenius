import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import type { Project } from "@shared/schema";

interface UserStats {
  totalProjects: number;
  liveDeployments: number;
  githubRepos: number;
  avgGenerationTime: string;
}

export function ProjectsTab() {
  const { user } = useAuth();

  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<UserStats>({
    queryKey: ["/api/stats"],
  });

  if (projectsLoading || statsLoading) {
    return (
      <div className="flex-1 p-6 space-y-6">
        <div className="grid grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-card border border-border rounded-lg p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-8 bg-muted rounded mb-4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <div className="w-2 h-2 bg-chart-2 rounded-full"></div>;
      case 'generating':
        return <div className="w-2 h-2 bg-chart-3 rounded-full animate-pulse"></div>;
      case 'failed':
        return <div className="w-2 h-2 bg-destructive rounded-full"></div>;
      case 'deployed':
        return <div className="w-2 h-2 bg-chart-2 rounded-full"></div>;
      default:
        return <div className="w-2 h-2 bg-muted rounded-full"></div>;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Complete';
      case 'generating':
        return 'Building';
      case 'failed':
        return 'Failed';
      case 'deployed':
        return 'Live';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Projects</p>
              <p className="text-2xl font-bold" data-testid="stat-total-projects">
                {stats?.totalProjects || 0}
              </p>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <i className="fas fa-folder text-primary"></i>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Live Deployments</p>
              <p className="text-2xl font-bold" data-testid="stat-live-deployments">
                {stats?.liveDeployments || 0}
              </p>
            </div>
            <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
              <i className="fas fa-globe text-chart-2"></i>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">GitHub Repos</p>
              <p className="text-2xl font-bold" data-testid="stat-github-repos">
                {stats?.githubRepos || 0}
              </p>
            </div>
            <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
              <i className="fab fa-github text-chart-3"></i>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Generation Time</p>
              <p className="text-2xl font-bold" data-testid="stat-generation-time">
                {stats?.avgGenerationTime || '0m'}
              </p>
            </div>
            <div className="w-10 h-10 bg-chart-4/10 rounded-lg flex items-center justify-center">
              <i className="fas fa-clock text-chart-4"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-space-grotesk text-lg font-semibold">Recent Projects</h3>
          <button className="text-sm text-primary hover:underline" data-testid="button-view-all">
            View All
          </button>
        </div>
        
        {projects.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <i className="fas fa-folder-open text-4xl text-muted-foreground mb-4"></i>
            <h3 className="font-medium text-lg mb-2">No projects yet</h3>
            <p className="text-muted-foreground mb-6">
              Create your first SaaS project to get started
            </p>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
              <i className="fas fa-plus mr-2"></i>
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project: any) => (
              <div key={project.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-medium mb-1" data-testid={`project-name-${project.id}`}>
                      {project.name}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`project-description-${project.id}`}>
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getStatusIcon(project.status)}
                    <span className="text-xs text-muted-foreground">
                      {getStatusText(project.status)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                  <span data-testid={`project-tech-${project.id}`}>
                    {project.techStack?.slice(0, 2).join(' + ') || 'React + Node.js'}
                  </span>
                  <span data-testid={`project-date-${project.id}`}>
                    {new Date(project.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {project.status === 'completed' || project.status === 'deployed' ? (
                    <button className="flex-1 py-2 px-3 bg-primary text-primary-foreground rounded text-center text-sm hover:bg-primary/90 transition-colors" data-testid={`button-view-live-${project.id}`}>
                      <i className="fas fa-external-link-alt mr-1"></i>
                      View Live
                    </button>
                  ) : project.status === 'generating' ? (
                    <button className="flex-1 py-2 px-3 bg-muted text-muted-foreground rounded text-center text-sm cursor-not-allowed" disabled data-testid={`button-building-${project.id}`}>
                      <i className="fas fa-cog mr-1 animate-spin"></i>
                      Building...
                    </button>
                  ) : (
                    <button className="flex-1 py-2 px-3 bg-destructive text-destructive-foreground rounded text-center text-sm" data-testid={`button-retry-${project.id}`}>
                      <i className="fas fa-redo mr-1"></i>
                      Retry
                    </button>
                  )}
                  {project.githubUrl && (
                    <button className="p-2 text-muted-foreground hover:text-foreground" data-testid={`button-github-${project.id}`}>
                      <i className="fab fa-github"></i>
                    </button>
                  )}
                  <button className="p-2 text-muted-foreground hover:text-foreground" data-testid={`button-download-${project.id}`}>
                    <i className="fas fa-download"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
