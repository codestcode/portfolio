import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, TrendingUp } from "lucide-react"

const experiences = [
  {
    title: "React Front-End Trainee",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Cairo, Egypt",
    period: "Jun 2025 – Present",
    type: "Internship (Hybrid)",
    description:
      "Participating in a government-backed training initiative focused on building modern front-end web applications.",
    achievements: [
      "Building hands-on projects with mentorship to strengthen real-world problem-solving skills",
      "Collaborating with fellow trainees to implement responsive layouts and integrate APIs",
      "Enhancing both technical and teamwork abilities in a hybrid learning environment",
    ],
    technologies: ["React.js", "Bootstrap", "TypeScript", "CSS", "JavaScript", "Git", "GitHub"],
  },
  {
    title: "Freelance React Front-End Developer",
    company: "Self-Employed",
    location: "Remote",
    period: "2024 – Present",
    type: "Freelance",
    description:
      "Junior developer actively building modern, responsive web applications and continuously learning new technologies.",
    achievements: [
      "Building modern, responsive web applications using React.js and Tailwind CSS",
      "Implementing AI integration and exploring full-stack development",
      "Seeking opportunities to contribute to real-world projects and grow professionally",
    ],
    technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "AI APIs"],
  },
  {
    title: "Problem Solving Instructor",
    company: "HIMIT Problem Solving Community",
    location: "Kafr El-Sheikh, Egypt",
    period: "2024 – Present",
    type: "Teaching",
    description:
      "Designing and delivering course content for algorithms and data structures to help students excel in competitive programming.",
    achievements: [
      "Taught 20+ students through theoretical sessions and hands-on workshops",
      "Helped students improve problem-solving abilities by an average of 30%",
      "Mentored students in applying efficient solutions to real-world challenges",
    ],
    technologies: ["C++", "Python", "Algorithms", "Data Structures", "Teaching", "Mentorship"],
  },
  {
    title: "HR Recruiter & Marketing Team Member",
    company: "Talent Hub",
    location: "Remote",
    period: "2024 – 2025",
    type: "Part-time",
    description:
      "Managed recruitment processes and marketing initiatives to attract top talent and improve company visibility.",
    achievements: [
      "Published job listings on social media, increasing applicant engagement by 25%",
      "Managed applicant data in Excel for organized tracking and efficient follow-ups",
      "Designed branded job posters to maintain consistent professional visual identity",
      "Created detailed recruitment process presentation for team onboarding",
    ],
    technologies: ["Excel", "Social Media Marketing", "Graphic Design", "Process Documentation"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">Professional Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building expertise through diverse roles in development, teaching, and team collaboration
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <h3 className="font-heading font-bold text-xl text-card-foreground mb-2">{exp.title}</h3>
                    <p className="font-semibold text-primary text-lg mb-2">{exp.company}</p>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                  </div>

                  <div className="flex flex-col gap-2 lg:text-right">
                    <Badge variant="secondary" className="w-fit lg:ml-auto">
                      {exp.type}
                    </Badge>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground lg:justify-end">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground lg:justify-end">
                      <MapPin className="h-4 w-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
                    <Users className="h-4 w-4 text-secondary" />
                    Technologies & Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="outline"
                        className="border-primary/30 text-primary hover:bg-primary/10"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
