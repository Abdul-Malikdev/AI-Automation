import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="container mx-auto p-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-4xl font-bold gradient-text animate-slide-in">Settings</h1>
        <p className="text-muted-foreground animate-fade-in">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-2xl">Profile</CardTitle>
          <CardDescription>Update your personal information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="john@example.com" />
          </div>
          <Button className="bg-primary">Save Changes</Button>
        </CardContent>
      </Card>

      {/* API Settings */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-2xl">API Configuration</CardTitle>
          <CardDescription>Configure your AI and integration settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="api-key">OpenAI API Key</Label>
            <Input id="api-key" type="password" placeholder="sk-..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">Default AI Model</Label>
            <Input id="model" placeholder="gpt-5" />
          </div>
          <Button className="bg-primary">Update API Settings</Button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-2xl">Notifications</CardTitle>
          <CardDescription>Manage your notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Workflow Completion</Label>
              <p className="text-sm text-muted-foreground">Get notified when workflows complete</p>
            </div>
            <Switch />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Error Alerts</Label>
              <p className="text-sm text-muted-foreground">Receive alerts for workflow failures</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekly Reports</Label>
              <p className="text-sm text-muted-foreground">Get weekly analytics summaries</p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="bg-card border-destructive/50">
        <CardHeader>
          <CardTitle className="text-2xl text-destructive">Danger Zone</CardTitle>
          <CardDescription>Irreversible and destructive actions</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">Delete Account</Button>
        </CardContent>
      </Card>
    </div>
  );
}
