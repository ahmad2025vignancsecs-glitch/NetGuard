import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Settings as SettingsIcon, Bell, Shield, Gauge } from "lucide-react";

export default function SettingsPage() {
  const [sensitivity, setSensitivity] = useState([65]);
  const [alertThreshold, setAlertThreshold] = useState([80]);
  const [emailNotif, setEmailNotif] = useState(true);
  const [slackNotif, setSlackNotif] = useState(false);
  const [autoBlock, setAutoBlock] = useState(false);
  const [refreshRate, setRefreshRate] = useState("3");

  const handleSave = () => {
    toast.success("Settings saved successfully", {
      description: "Your configuration has been updated.",
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground font-mono">Configure detection and notification preferences</p>
      </div>

      {/* Detection */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Gauge className="h-4 w-4 text-cyber-cyan" /> Detection Configuration
          </CardTitle>
          <CardDescription>Adjust anomaly detection sensitivity and thresholds</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Detection Sensitivity</Label>
              <span className="text-sm font-mono text-cyber-cyan">{sensitivity[0]}%</span>
            </div>
            <Slider value={sensitivity} onValueChange={setSensitivity} max={100} step={1} />
            <p className="text-xs text-muted-foreground">Higher values detect more anomalies but may increase false positives</p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Alert Threshold</Label>
              <span className="text-sm font-mono text-cyber-amber">{alertThreshold[0]}%</span>
            </div>
            <Slider value={alertThreshold} onValueChange={setAlertThreshold} max={100} step={1} />
            <p className="text-xs text-muted-foreground">Minimum anomaly confidence score to trigger an alert</p>
          </div>
          <div className="space-y-3">
            <Label className="text-sm">Data Refresh Rate</Label>
            <Select value={refreshRate} onValueChange={setRefreshRate}>
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 second</SelectItem>
                <SelectItem value="3">3 seconds</SelectItem>
                <SelectItem value="5">5 seconds</SelectItem>
                <SelectItem value="10">10 seconds</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Bell className="h-4 w-4 text-cyber-amber" /> Notifications
          </CardTitle>
          <CardDescription>Manage alert notification channels</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Email Notifications</Label>
            <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-sm">Slack Integration</Label>
            <Switch checked={slackNotif} onCheckedChange={setSlackNotif} />
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Shield className="h-4 w-4 text-cyber-red" /> Security Response
          </CardTitle>
          <CardDescription>Automated response configuration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm">Auto-block Compromised IPs</Label>
              <p className="text-xs text-muted-foreground">Automatically block IPs with critical anomaly scores</p>
            </div>
            <Switch checked={autoBlock} onCheckedChange={setAutoBlock} />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="w-full">
        Save Configuration
      </Button>
    </div>
  );
}
