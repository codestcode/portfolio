import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Sparkles, BarChart3, Utensils } from "lucide-react"

const projects = [
  {
    title: "SyncFocus - AI-Powered Smart Habit Tracker",
    description:
      "A comprehensive productivity app featuring Smart Dashboard, Study Tracker, and Expense Tracker with AI-powered suggestions for enhanced user productivity.",
    icon: <Sparkles className="h-6 w-6" />,
    image: "/productivity-dashboard-ai.png",
    technologies: ["React 19", "Tailwind CSS", "Vite", "Firebase", "Recharts", "AI APIs"],
    features: [
      "Real-time syncing with Firebase authentication",
      "AI-powered personalized productivity tips",
      "Interactive data visualization with Recharts",
      "Offline data persistence with localStorage",
    ],
    githubUrl: "https://github.com/codestcode/syncfocus",
    liveUrl: "#",
    highlight: true,
  },
  {
    title: "AI-Powered Recipe Generator",
    description:
      "Full-stack React.js application that generates unique recipes based on user-inputted ingredients using AI-driven APIs.",
    icon: <Utensils className="h-6 w-6" />,
    image: "/modern-recipe-app.png",
    technologies: ["React.js", "Node.js", "CSS", "AI APIs", "Git"],
    features: [
      "AI-driven recipe suggestions based on available ingredients",
      "Optimized Node.js logic reducing response time by 15%",
      "Responsive, modern UI with seamless state management",
      "Full-stack architecture with RESTful API integration",
    ],
    githubUrl: "https://github.com/codestcode/mealmoment",
    liveUrl: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Modern, responsive portfolio showcasing projects, skills, and experience with smooth animations and performance optimization.",
    icon: <BarChart3 className="h-6 w-6" />,
    image: "/modern-portfolio-website.png",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Git"],
    features: [
      "Collaborated with UI/UX designer for user-centered design",
      "Smooth animations and performance-optimized components",
      "Clean, modern layout showcasing professional work",
      "Responsive design across all device sizes",
    ],
    githubUrl: "https://github.com/codestcode/portfoliooo",
    liveUrl: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing innovative solutions that blend modern technology with user-centered design
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`bg-background border-border hover:shadow-xl transition-all duration-300 ${
                project.highlight ? "ring-2 ring-primary/20" : ""
              }`}
            >
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  {project.highlight && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Featured</Badge>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-primary">{project.icon}</div>
                    <h3 className="font-heading font-bold text-xl text-card-foreground">{project.title}</h3>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-card-foreground mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="secondary"
                          className="bg-secondary/10 text-secondary hover:bg-secondary/20"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" className="flex items-center gap-2 bg-primary hover:bg-primary/90" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="font-semibold bg-transparent" asChild>
            <a href="https://github.com/codestcode" target="_blank" rel="noopener noreferrer">
              View All Projects on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
