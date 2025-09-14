import { useAuth } from "@/hooks/useAuth";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const { user } = useAuth();

  const navItems = [
    { id: "builder", label: "Dashboard", icon: "fas fa-home" },
    { id: "builder", label: "New Project", icon: "fas fa-plus" },
    { id: "projects", label: "My Projects", icon: "fas fa-folder" },
    { id: "templates", label: "Templates", icon: "fas fa-template" },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo and Brand */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <i className="fas fa-bolt text-primary-foreground text-sm"></i>
          </div>
          <div>
            <h1 className="font-space-grotesk font-bold text-lg">SaaS Builder</h1>
            <p className="text-xs text-muted-foreground">AI-Powered Generator</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <button
          onClick={() => onTabChange("builder")}
          className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
            activeTab === "builder"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
          data-testid="nav-dashboard"
        >
          <i className="fas fa-home w-4 h-4"></i>
          <span>Dashboard</span>
        </button>
        <button
          onClick={() => onTabChange("builder")}
          className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          data-testid="nav-new-project"
        >
          <i className="fas fa-plus w-4 h-4"></i>
          <span>New Project</span>
        </button>
        <button
          onClick={() => onTabChange("projects")}
          className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
            activeTab === "projects"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
          data-testid="nav-projects"
        >
          <i className="fas fa-folder w-4 h-4"></i>
          <span>My Projects</span>
        </button>
        <button
          onClick={() => onTabChange("templates")}
          className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
            activeTab === "templates"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
          data-testid="nav-templates"
        >
          <i className="fas fa-template w-4 h-4"></i>
          <span>Templates</span>
        </button>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            {user?.profileImageUrl ? (
              <img 
                src={user.profileImageUrl} 
                alt="Profile" 
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <i className="fas fa-user text-muted-foreground text-sm"></i>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium" data-testid="user-name">
              {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email : 'User'}
            </p>
            <p className="text-xs text-muted-foreground">Pro Plan</p>
          </div>
          <button 
            className="text-muted-foreground hover:text-foreground"
            data-testid="settings-button"
          >
            <i className="fas fa-cog w-4 h-4"></i>
          </button>
        </div>
      </div>
    </aside>
  );
}
