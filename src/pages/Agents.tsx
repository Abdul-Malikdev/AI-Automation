import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Plus, Settings, Activity, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const agents = [
  {
    id: 1,
    name: "Email Summarizer",
    type: "Text Processing",
    status: "active",
    tasks: 2847,
    accuracy: 98,
    model: "GPT-5",
  },
  {
    id: 2,
    name: "Sentiment Analyzer",
    type: "Analysis",
    status: "active",
    tasks: 1523,
    accuracy: 95,
    model: "GPT-5-mini",
  },
  {
    id: 3,
    name: "Document Parser",
    type: "Data Extraction",
    status: "training",
    tasks: 456,
    accuracy: 92,
    model: "GPT-5",
  },
  {
    id: 4,
    name: "Content Generator",
    type: "Creative",
    status: "active",
    tasks: 3421,
    accuracy: 97,
    model: "GPT-5",
  },
];

export default function Agents() {
  return (
    <div className="container mx-auto p-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold gradient-text animate-slide-in">AI Agents</h1>
          <p className="text-muted-foreground animate-fade-in">Manage your intelligent automation agents</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 hover:scale-105 smooth-transition shadow-lg hover:shadow-xl">
          <Plus className="mr-2 h-4 w-4" />
          Create Agent
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 hover-lift smooth-transition hover:card-glow animate-scale-in">
          <CardHeader>
            <CardTitle className="text-lg">Total Agents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">{agents.length}</div>
            <p className="text-sm text-muted-foreground mt-1">Across all workflows</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-accent/10 to-primary/10 hover-lift smooth-transition hover:card-glow animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <CardHeader>
            <CardTitle className="text-lg">Active Agents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">
              {agents.filter((a) => a.status === "active").length}
            </div>
            <p className="text-sm text-muted-foreground mt-1">Currently processing tasks</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 hover-lift smooth-transition hover:card-glow animate-scale-in" style={{ animationDelay: "0.2s" }}>
          <CardHeader>
            <CardTitle className="text-lg">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">
              {agents.reduce((acc, a) => acc + a.tasks, 0).toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground mt-1">Tasks completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Agents Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Your AI Agents</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {agents.map((agent, index) => (
            <Card 
              key={agent.id} 
              className="bg-card hover-lift smooth-transition hover:card-glow group animate-scale-in hover:border-primary/40"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent shadow-lg group-hover:shadow-xl group-hover:scale-110 smooth-transition">
                      <Bot className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{agent.name}</CardTitle>
                      <CardDescription>{agent.type}</CardDescription>
                    </div>
                  </div>
                  <Badge
                    variant={agent.status === "active" ? "default" : "secondary"}
                    className={agent.status === "active" ? "bg-accent" : ""}
                  >
                    {agent.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Accuracy</span>
                    <span className="font-semibold text-foreground">{agent.accuracy}%</span>
                  </div>
                  <Progress value={agent.accuracy} className="h-2" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Tasks</p>
                      <p className="font-semibold text-foreground">{agent.tasks.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">Model</p>
                      <p className="font-semibold text-foreground">{agent.model}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="flex-1 hover:border-primary/40 smooth-transition">
                    <Settings className="mr-2 h-4 w-4" />
                    Configure
                  </Button>
                  <Button variant="default" className="flex-1 bg-primary hover:scale-105 smooth-transition shadow-md hover:shadow-lg">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
