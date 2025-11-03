import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Activity, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const metrics = [
  { label: "Success Rate", value: 98.5, color: "bg-green-500" },
  { label: "Average Speed", value: 87, color: "bg-primary" },
  { label: "Agent Efficiency", value: 94, color: "bg-accent" },
  { label: "Cost Optimization", value: 91, color: "bg-primary" },
];

const topWorkflows = [
  { name: "Social Media Monitor", executions: 2341, success: 99.2 },
  { name: "Data Sync Automation", executions: 4123, success: 98.8 },
  { name: "Email to Slack Summary", executions: 1247, success: 97.5 },
  { name: "Document Analyzer", executions: 856, success: 96.3 },
];

export default function Analytics() {
  return (
    <div className="container mx-auto p-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-4xl font-bold gradient-text animate-slide-in">Analytics</h1>
        <p className="text-muted-foreground animate-fade-in">Monitor performance and insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Executions
            </CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">8,567</div>
            <p className="text-xs text-accent mt-1">+12.5% from last month</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Workflows
            </CardTitle>
            <Zap className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">12</div>
            <p className="text-xs text-accent mt-1">+4 this week</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Success Rate
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">98.5%</div>
            <p className="text-xs text-accent mt-1">+0.2% improvement</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Time Saved
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">847h</div>
            <p className="text-xs text-accent mt-1">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-2xl">Performance Metrics</CardTitle>
          <CardDescription>Overall system performance indicators</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{metric.label}</span>
                <span className="text-sm font-semibold text-foreground">{metric.value}%</span>
              </div>
              <Progress value={metric.value} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Top Workflows */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-2xl">Top Performing Workflows</CardTitle>
          <CardDescription>Workflows ranked by execution count</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topWorkflows.map((workflow, index) => (
              <div
                key={workflow.name}
                className="flex items-center justify-between p-4 rounded-lg border border-border bg-gradient-to-r from-primary/5 to-accent/5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{workflow.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {workflow.executions.toLocaleString()} executions
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-foreground">{workflow.success}%</div>
                  <p className="text-xs text-muted-foreground">Success rate</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chart Placeholder */}
      <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl">Execution Trends</CardTitle>
          <CardDescription>Daily workflow execution over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 mx-auto mb-4 text-primary" />
              <p className="text-sm">Chart visualization coming soon</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
