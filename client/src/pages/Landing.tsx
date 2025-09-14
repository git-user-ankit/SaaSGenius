export function Landing() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto">
            <i className="fas fa-bolt text-primary-foreground text-2xl"></i>
          </div>
          <h1 className="font-space-grotesk text-4xl md:text-6xl font-bold">
            Micro-SaaS Builder Agent
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Turn your SaaS ideas into reality with AI-powered code generation. 
            Get a complete full-stack application in minutes, not months.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 text-left">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <i className="fas fa-magic text-primary"></i>
            </div>
            <h3 className="font-semibold mb-2">AI Code Generation</h3>
            <p className="text-sm text-muted-foreground">
              Describe your idea and watch AI generate complete React + Node.js applications
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center mb-4">
              <i className="fas fa-rocket text-chart-2"></i>
            </div>
            <h3 className="font-semibold mb-2">Auto Deployment</h3>
            <p className="text-sm text-muted-foreground">
              Automatic GitHub repository creation and deployment to Vercel & Railway
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center mb-4">
              <i className="fas fa-template text-chart-3"></i>
            </div>
            <h3 className="font-semibold mb-2">Ready Templates</h3>
            <p className="text-sm text-muted-foreground">
              Choose from pre-built SaaS templates for common use cases
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <a
            href="/api/login"
            className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium text-lg hover:bg-primary/90 transition-colors"
            data-testid="button-login"
          >
            <i className="fas fa-sign-in-alt mr-3"></i>
            Get Started - Sign In
          </a>
          <p className="text-sm text-muted-foreground">
            Sign in with your Replit account to start building
          </p>
        </div>
      </div>
    </div>
  );
}
