import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Frontend Development",
    icon: "🎨",
    skills: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "React Router",
      "Vite",
      "Framer Motion",
      "Redux Toolkit",
    ],
  },
  {
    title: "Backend & Database",
    icon: "⚙️",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "SQL", "RESTful APIs", "Cloud Hosting"],
  },
  {
    title: "Programming Languages",
    icon: "💻",
    skills: ["JavaScript", "C++", "Python", "C#", "TypeScript"],
  },
  {
    title: "Tools & Technologies",
    icon: "🛠️",
    skills: ["Git", "GitHub", "AI Integration", "Algorithms", "Data Structures", "Problem Solving"],
  },
  {
    title: "Soft Skills",
    icon: "🤝",
    skills: ["Teaching", "Teamwork", "Communication", "Adaptability", "Time Management", "Leadership"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-background border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="font-heading font-semibold text-lg text-card-foreground">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
            <CardContent className="p-8">
              <h3 className="font-heading font-semibold text-xl mb-4 text-foreground">
                Currently Learning & Exploring
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                <Badge variant="outline" className="border-secondary text-secondary">
                  Advanced Node.js
                </Badge>
                <Badge variant="outline" className="border-secondary text-secondary">
                  MongoDB Optimization
                </Badge>
                <Badge variant="outline" className="border-secondary text-secondary">
                  AI/ML Integration
                </Badge>
                <Badge variant="outline" className="border-secondary text-secondary">
                  Cloud Architecture
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
