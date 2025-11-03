import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Workflow, Zap, TrendingUp, Plus, Play, Clock, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const stats = [
  { name: "Active Workflows", value: "12", icon: Workflow, change: "+4.5%", trend: "up" },
  { name: "AI Agents", value: "8", icon: Bot, change: "+2.3%", trend: "up" },
  { name: "Tasks Today", value: "284", icon: Zap, change: "+12.5%", trend: "up" },
  { name: "Success Rate", value: "98.5%", icon: TrendingUp, change: "+0.2%", trend: "up" },
];

const recentWorkflows = [
  { id: 1, name: "Email to Slack Summary", status: "running", lastRun: "2 min ago", tasks: 47 },
  { id: 2, name: "Document Analyzer", status: "success", lastRun: "15 min ago", tasks: 23 },
  { id: 3, name: "Social Media Monitor", status: "running", lastRun: "1 hour ago", tasks: 156 },
  { id: 4, name: "Data Sync Automation", status: "success", lastRun: "3 hours ago", tasks: 89 },
];

export default function Dashboard() {
  return (
    <div className="container mx-auto p-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold gradient-text animate-slide-in">Dashboard</h1>
          <p className="text-muted-foreground animate-fade-in">Monitor your AI-powered automations</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 hover:scale-105 smooth-transition shadow-lg hover:shadow-xl">
          <Plus className="mr-2 h-4 w-4" />
          New Workflow
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card 
            key={stat.name} 
            className="bg-card hover-lift smooth-transition hover:card-glow animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.name}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-accent mt-1">
                {stat.change} from last week
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Workflows */}
      <Card className="bg-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Recent Workflows</CardTitle>
              <CardDescription>Your active automation workflows</CardDescription>
            </div>
            <Button variant="outline">View All</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentWorkflows.map((workflow) => (
              <div
                key={workflow.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border bg-gradient-to-r from-primary/5 to-accent/5 hover:shadow-lg hover:-translate-y-0.5 smooth-transition hover:border-primary/40"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Workflow className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{workflow.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {workflow.lastRun}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {workflow.tasks} tasks completed
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {workflow.status === "running" ? (
                    <Badge variant="default" className="bg-accent">
                      <Play className="mr-1 h-3 w-3" />
                      Running
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400">
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      Success
                    </Badge>
                  )}
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 hover-lift smooth-transition cursor-pointer hover:border-primary/40 group">
          <CardHeader>
            <Bot className="h-8 w-8 text-primary mb-2 group-hover:scale-110 smooth-transition" />
            <CardTitle>Create AI Agent</CardTitle>
            <CardDescription>Deploy a new intelligent automation agent</CardDescription>
          </CardHeader>
        </Card>
        <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20 hover-lift smooth-transition cursor-pointer hover:border-accent/40 group">
          <CardHeader>
            <Workflow className="h-8 w-8 text-accent mb-2 group-hover:scale-110 smooth-transition" />
            <CardTitle>Build Workflow</CardTitle>
            <CardDescription>Design custom automation workflows</CardDescription>
          </CardHeader>
        </Card>
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 hover-lift smooth-transition cursor-pointer hover:border-primary/40 group">
          <CardHeader>
            <Zap className="h-8 w-8 text-primary mb-2 group-hover:scale-110 smooth-transition" />
            <CardTitle>Quick Automation</CardTitle>
            <CardDescription>Use AI to create instant automations</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
