import { useState } from "react";

interface GeneratedProjectModalProps {
  project: any;
  onClose: () => void;
}

export function GeneratedProjectModal({ project, onClose }: GeneratedProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'links' | 'files'>('links');

  const projectLinks = {
    frontend: project.frontendUrl || `${project.name?.toLowerCase().replace(/\s+/g, '')}.vercel.app`,
    backend: project.backendUrl || `${project.name?.toLowerCase().replace(/\s+/g, '')}-api.railway.app`,
    github: project.githubUrl || `github.com/user/${project.name?.toLowerCase().replace(/\s+/g, '')}`
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const sampleEnvVars = `# Frontend (.env.local)
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Backend (.env)
DATABASE_URL=postgresql://...
STRIPE_SECRET_KEY=sk_test_...
JWT_SECRET=your_secret`;

  const sampleFileStructure = `📁 frontend/
├── pages/
├── login.js
├── dashboard.js
├── invoices.js
└── settings.js
├── components/
├── InvoiceForm.jsx
├── PaymentButton.jsx
└── Layout.jsx
└── styles/

📁 backend/
├── routes/
├── auth.js
├── invoices.js
└── payments.js
├── models/
├── User.js
└── Invoice.js
└── server.js`;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50">
      <div className="min-h-screen px-4 text-center flex items-center justify-center">
        <div className="inline-block bg-card rounded-lg text-left overflow-hidden shadow-xl transform transition-all max-w-6xl w-full">
          <div className="bg-card px-6 py-4 border-b border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium">Project Generated Successfully!</h3>
                <p className="text-sm text-muted-foreground">Your SaaS application is ready</p>
              </div>
              <button 
                className="text-muted-foreground hover:text-foreground"
                onClick={onClose}
                data-testid="button-close-modal"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>
          
          <div className="bg-card px-6 py-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Project Details */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Project Links</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Frontend (Live)</p>
                        <p className="text-xs text-muted-foreground" data-testid="text-frontend-url">
                          {projectLinks.frontend}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          className="p-1 text-muted-foreground hover:text-foreground"
                          data-testid="button-open-frontend"
                        >
                          <i className="fas fa-external-link-alt"></i>
                        </button>
                        <button 
                          className="p-1 text-muted-foreground hover:text-foreground"
                          onClick={() => copyToClipboard(projectLinks.frontend)}
                          data-testid="button-copy-frontend"
                        >
                          <i className="fas fa-copy"></i>
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Backend API</p>
                        <p className="text-xs text-muted-foreground" data-testid="text-backend-url">
                          {projectLinks.backend}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          className="p-1 text-muted-foreground hover:text-foreground"
                          data-testid="button-open-backend"
                        >
                          <i className="fas fa-external-link-alt"></i>
                        </button>
                        <button 
                          className="p-1 text-muted-foreground hover:text-foreground"
                          onClick={() => copyToClipboard(projectLinks.backend)}
                          data-testid="button-copy-backend"
                        >
                          <i className="fas fa-copy"></i>
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="text-sm font-medium">GitHub Repository</p>
                        <p className="text-xs text-muted-foreground" data-testid="text-github-url">
                          {projectLinks.github}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          className="p-1 text-muted-foreground hover:text-foreground"
                          data-testid="button-open-github"
                        >
                          <i className="fab fa-github"></i>
                        </button>
                        <button 
                          className="p-1 text-muted-foreground hover:text-foreground"
                          onClick={() => copyToClipboard(projectLinks.github)}
                          data-testid="button-copy-github"
                        >
                          <i className="fas fa-copy"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Environment Variables</h4>
                  <div className="code-block p-4 font-geist-mono text-sm bg-card border border-border rounded-lg overflow-hidden">
                    <pre className="whitespace-pre-wrap text-muted-foreground">
                      {sampleEnvVars}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Code Preview */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Generated Files</h4>
                  <div className="code-block h-64 overflow-y-auto editor-scroll bg-card border border-border rounded-lg">
                    <div className="p-4 font-geist-mono text-sm">
                      <pre className="whitespace-pre-wrap text-muted-foreground">
                        {sampleFileStructure}
                      </pre>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button 
                    className="flex-1 py-2 px-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    data-testid="button-download-zip"
                  >
                    <i className="fas fa-download mr-2"></i>
                    Download ZIP
                  </button>
                  <button 
                    className="flex-1 py-2 px-4 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                    data-testid="button-clone-repo"
                  >
                    <i className="fas fa-clone mr-2"></i>
                    Clone Repo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
