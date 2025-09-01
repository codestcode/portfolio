import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react"

export function Education() {
  return (
    <section id="education" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">Education & Achievements</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building a strong foundation in computer science and continuous learning
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-border hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-start gap-6">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-heading font-bold text-2xl text-card-foreground mb-2">
                        Bachelor of Computer Science
                      </h3>
                      <p className="font-semibold text-primary text-lg mb-2">
                        Higher Institute Of Engineering And Technology
                      </p>
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <MapPin className="h-4 w-4" />
                        <span>Kafr El-Sheikh, Egypt</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>2023 - Present</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <Badge className="bg-primary text-primary-foreground w-fit lg:ml-auto">
                        <Award className="h-4 w-4 mr-2" />
                        3.7 GPA
                      </Badge>
                      <Badge variant="secondary" className="w-fit lg:ml-auto">
                        TOP 10%
                      </Badge>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-card-foreground mb-3">Core Subjects</h4>
                      <ul className="space-y-2">
                        {[
                          "Data Structures & Algorithms",
                          "Object-Oriented Programming",
                          "Database Management Systems",
                          "Software Engineering",
                          "Computer Networks",
                          "Operating Systems",
                        ].map((subject, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-muted-foreground">{subject}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-card-foreground mb-3">Achievements & Activities</h4>
                      <ul className="space-y-2">
                        {[
                          "Maintained 3.7 GPA while balancing multiple projects",
                          "Active participant in competitive programming",
                          "ICPC/ACPC contest team member",
                          "Solved 50+ algorithmic challenges",
                          "Teaching assistant for junior students",
                          "Led study groups for complex subjects",
                        ].map((achievement, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-muted-foreground">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <p className="text-sm text-muted-foreground">Algorithmic Problems Solved</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-secondary mb-2">20+</div>
                <p className="text-sm text-muted-foreground">Students Taught</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-accent mb-2">30%</div>
                <p className="text-sm text-muted-foreground">Average Student Improvement</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
