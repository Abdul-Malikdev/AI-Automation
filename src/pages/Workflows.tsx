import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Play, Pause, Trash2, Edit, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const workflows = [
  {
    id: 1,
    name: "Email to Slack Summary",
    description: "Automatically summarize emails and post to Slack",
    status: "active",
    triggers: "New Email",
    actions: ["AI Summary", "Post to Slack"],
    executions: 1247,
  },
  {
    id: 2,
    name: "Document Analyzer",
    description: "Extract insights from uploaded documents",
    status: "active",
    triggers: "File Upload",
    actions: ["AI Analysis", "Generate Report"],
    executions: 856,
  },
  {
    id: 3,
    name: "Social Media Monitor",
    description: "Track mentions and sentiment on social platforms",
    status: "paused",
    triggers: "Social Mention",
    actions: ["Sentiment Analysis", "Alert Team"],
    executions: 2341,
  },
  {
    id: 4,
    name: "Data Sync Automation",
    description: "Sync data between multiple platforms",
    status: "active",
    triggers: "Schedule (Hourly)",
    actions: ["Fetch Data", "Transform", "Sync"],
    executions: 4123,
  },
];

export default function Workflows() {
  return (
    <div className="container mx-auto p-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold gradient-text animate-slide-in">Workflows</h1>
          <p className="text-muted-foreground animate-fade-in">Create and manage your automation workflows</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 hover:scale-105 smooth-transition shadow-lg hover:shadow-xl">
          <Plus className="mr-2 h-4 w-4" />
          Create Workflow
        </Button>
      </div>

      {/* Workflow Builder Preview */}
      <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 hover-lift smooth-transition hover:card-glow">
        <CardHeader>
          <CardTitle className="text-2xl">Workflow Builder</CardTitle>
          <CardDescription>Visual workflow automation designer</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center gap-4 p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg hover:scale-110 smooth-transition cursor-pointer animate-scale-in">
                <span className="text-sm font-bold">Trigger</span>
              </div>
              <ArrowRight className="h-6 w-6 text-primary animate-pulse-slow" />
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-lg hover:scale-110 smooth-transition cursor-pointer animate-scale-in" style={{ animationDelay: "0.1s" }}>
                <span className="text-sm font-bold">AI</span>
              </div>
              <ArrowRight className="h-6 w-6 text-accent animate-pulse-slow" style={{ animationDelay: "0.5s" }} />
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg hover:scale-110 smooth-transition cursor-pointer animate-scale-in" style={{ animationDelay: "0.2s" }}>
                <span className="text-sm font-bold">Action</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Connect triggers, AI processing, and actions to build powerful automations
            </p>
            <Button variant="outline">Open Builder</Button>
          </div>
        </CardContent>
      </Card>

      {/* Workflows List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Your Workflows</h2>
        <div className="grid gap-4">
          {workflows.map((workflow, index) => (
            <Card 
              key={workflow.id} 
              className="bg-card hover-lift smooth-transition hover:card-glow hover:border-primary/40 group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-foreground">{workflow.name}</h3>
                      <Badge
                        variant={workflow.status === "active" ? "default" : "secondary"}
                        className={workflow.status === "active" ? "bg-accent" : ""}
                      >
                        {workflow.status}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-4">{workflow.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Trigger:</span>
                        <Badge variant="outline">{workflow.triggers}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Actions:</span>
                        {workflow.actions.map((action, i) => (
                          <Badge key={i} variant="outline" className="bg-primary/5">
                            {action}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-muted-foreground">
                        <span className="font-semibold text-foreground">{workflow.executions}</span> executions
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {workflow.status === "active" ? (
                      <Button variant="ghost" size="icon">
                        <Pause className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button variant="ghost" size="icon">
                        <Play className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
