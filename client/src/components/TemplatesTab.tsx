import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const sampleTemplates = [
  {
    id: "invoice-saas",
    name: "Invoice SaaS",
    description: "Complete invoicing solution with Stripe",
    category: "productivity",
    techStack: ["React", "Node.js", "Stripe", "Auth"],
    isPro: true,
    downloadCount: 2300,
    rating: 48, // 4.8 out of 5 (stored as integer 0-50)
    icon: "fas fa-receipt"
  },
  {
    id: "project-manager",
    name: "Project Manager",
    description: "Team collaboration and task tracking",
    category: "productivity",
    techStack: ["React", "Express", "MongoDB", "Socket.IO"],
    isPro: false,
    downloadCount: 5100,
    rating: 49,
    icon: "fas fa-tasks"
  },
  {
    id: "online-store",
    name: "Online Store",
    description: "Full e-commerce with payments & inventory",
    category: "e-commerce",
    techStack: ["Next.js", "Stripe", "PostgreSQL", "Admin"],
    isPro: true,
    downloadCount: 1800,
    rating: 47,
    icon: "fas fa-shopping-cart"
  },
  {
    id: "analytics-pro",
    name: "Analytics Pro",
    description: "Data visualization and reporting",
    category: "analytics",
    techStack: ["React", "D3.js", "Node.js", "Charts"],
    isPro: false,
    downloadCount: 3200,
    rating: 46,
    icon: "fas fa-chart-line"
  },
  {
    id: "chatapp-pro",
    name: "ChatApp Pro",
    description: "Real-time messaging with file sharing",
    category: "communication",
    techStack: ["React", "Socket.IO", "Redis", "AWS S3"],
    isPro: true,
    downloadCount: 987,
    rating: 48,
    icon: "fas fa-comments"
  },
  {
    id: "bookingflow",
    name: "BookingFlow",
    description: "Appointment booking with calendar",
    category: "productivity",
    techStack: ["Vue.js", "Laravel", "MySQL", "Calendar"],
    isPro: false,
    downloadCount: 1500,
    rating: 45,
    icon: "fas fa-calendar"
  }
];

export function TemplatesTab() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  // In a real app, this would be from the API
  const { data: templates = sampleTemplates, isLoading } = useQuery({
    queryKey: ["/api/templates"],
    queryFn: () => Promise.resolve(sampleTemplates), // Mock for now
  });

  const categories = ["All Categories", "E-commerce", "Productivity", "Analytics", "Communication"];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All Categories" || 
                           template.category === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const getGradientClass = (index: number) => {
    const gradients = [
      "from-primary/20 to-chart-1/20",
      "from-chart-2/20 to-chart-3/20",
      "from-chart-4/20 to-chart-5/20",
      "from-chart-1/20 to-primary/20",
      "from-chart-5/20 to-chart-3/20",
      "from-chart-3/20 to-chart-4/20"
    ];
    return gradients[index % gradients.length];
  };

  const getIconColor = (index: number) => {
    const colors = ["text-primary", "text-chart-2", "text-chart-4", "text-chart-1", "text-chart-5", "text-chart-3"];
    return colors[index % colors.length];
  };

  const handleUseTemplate = (template: any) => {
    // TODO: Implement template usage logic
    console.log("Using template:", template.id);
  };

  if (isLoading) {
    return (
      <div className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="h-48 bg-muted animate-pulse"></div>
              <div className="p-6">
                <div className="h-4 bg-muted rounded mb-2 animate-pulse"></div>
                <div className="h-3 bg-muted rounded mb-4 animate-pulse"></div>
                <div className="h-8 bg-muted rounded animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-space-grotesk text-lg font-semibold">SaaS Templates</h3>
          <p className="text-sm text-muted-foreground">Pre-built templates for common SaaS patterns</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground text-sm"></i>
            <input 
              type="text" 
              placeholder="Search templates..." 
              className="pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search-templates"
            />
          </div>
          <select 
            className="px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            data-testid="select-category"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {filteredTemplates.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <i className="fas fa-search text-4xl text-muted-foreground mb-4"></i>
          <h3 className="font-medium text-lg mb-2">No templates found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template, index) => (
            <div key={template.id} className="template-card bg-card border border-border rounded-lg overflow-hidden transition-all duration-200 hover:transform hover:-translate-y-2 hover:shadow-lg cursor-pointer">
              {/* Template preview */}
              <div className={`h-48 bg-gradient-to-br ${getGradientClass(index)} flex items-center justify-center`}>
                <div className="text-center">
                  <i className={`${template.icon} text-4xl ${getIconColor(index)} mb-2`}></i>
                  <p className="text-sm text-muted-foreground">{template.description.split(' ').slice(0, 2).join(' ')}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium mb-1" data-testid={`template-name-${template.id}`}>
                      {template.name}
                    </h4>
                    <p className="text-sm text-muted-foreground" data-testid={`template-description-${template.id}`}>
                      {template.description}
                    </p>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    template.isPro 
                      ? "bg-primary/10 text-primary"
                      : "bg-chart-2/10 text-chart-2"
                  }`}>
                    {template.isPro ? "Pro" : "Free"}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {template.techStack.map(tech => (
                    <span key={tech} className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span data-testid={`template-downloads-${template.id}`}>
                    <i className="fas fa-download mr-1"></i>
                    {(template.downloadCount / 1000).toFixed(1)}k uses
                  </span>
                  <span data-testid={`template-rating-${template.id}`}>
                    <i className="fas fa-star mr-1"></i>
                    {(template.rating / 10).toFixed(1)} rating
                  </span>
                </div>
                <button 
                  className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                  onClick={() => handleUseTemplate(template)}
                  data-testid={`button-use-template-${template.id}`}
                >
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
