import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Sidebar } from "@/components/Sidebar";
import { ProjectBuilder } from "@/components/ProjectBuilder";
import { ProjectsTab } from "@/components/ProjectsTab";
import { TemplatesTab } from "@/components/TemplatesTab";
import { useTheme } from "@/components/ThemeProvider";

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("builder");
  const [projectCount, setProjectCount] = useState(0);
  const { user, isLoading, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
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
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "builder":
        return <ProjectBuilder />;
      case "projects":
        return <ProjectsTab />;
      case "templates":
        return <TemplatesTab />;
      default:
        return <ProjectBuilder />;
    }
  };

  const getTabLabel = (tab: string) => {
    switch (tab) {
      case "projects":
        return `My Projects${projectCount > 0 ? ` (${projectCount})` : ''}`;
      case "templates":
        return "Templates";
      case "builder":
      default:
        return "Project Builder";
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-space-grotesk text-xl font-semibold">Project Builder</h2>
              <p className="text-sm text-muted-foreground">Turn your SaaS ideas into reality with AI</p>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                onClick={toggleTheme}
                data-testid="button-toggle-theme"
              >
                <i className={`${theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'} mr-2`}></i>
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
              <button 
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                onClick={() => setActiveTab("builder")}
                data-testid="button-new-project"
              >
                <i className="fas fa-plus mr-2"></i>
                New Project
              </button>
            </div>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="bg-card border-b border-border">
          <nav className="px-6">
            <div className="flex space-x-8">
              {["builder", "projects", "templates"].map((tab) => (
                <button
                  key={tab}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setActiveTab(tab)}
                  data-testid={`tab-${tab}`}
                >
                  {getTabLabel(tab)}
                </button>
              ))}
            </div>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
}
