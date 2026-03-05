import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  generateNodes,
  generateAlerts,
  generateAnomalyTimeSeries,
  generateTrafficDistribution,
  generateNewAlert,
  type Alert,
  type AnomalyDataPoint,
  type TrafficDistribution,
} from "@/lib/mockData";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, ReferenceLine,
} from "recharts";
import { Activity, AlertTriangle, Network, Shield, TrendingUp } from "lucide-react";

const severityColor: Record<string, string> = {
  critical: "text-cyber-red",
  warning: "text-cyber-amber",
  info: "text-cyber-cyan",
};

const severityBadge: Record<string, string> = {
  critical: "bg-cyber-red/20 text-cyber-red border-cyber-red/30",
  warning: "bg-cyber-amber/20 text-cyber-amber border-cyber-amber/30",
  info: "bg-cyber-cyan/20 text-cyber-cyan border-cyber-cyan/30",
};

export default function Dashboard() {
  const nodes = useMemo(() => generateNodes(30), []);
  const [alerts, setAlerts] = useState<Alert[]>(() => generateAlerts(20));
  const [anomalyData, setAnomalyData] = useState<AnomalyDataPoint[]>(() => generateAnomalyTimeSeries(60));
  const [traffic, setTraffic] = useState<TrafficDistribution[]>(() => generateTrafficDistribution());

  const totalNodes = nodes.length;
  const activeConnections = nodes.reduce((s, n) => s + n.connections, 0);
  const anomaliesDetected = alerts.filter((a) => a.severity === "critical").length;
  const threatLevel = anomaliesDetected > 5 ? "HIGH" : anomaliesDetected > 2 ? "MEDIUM" : "LOW";
  const threatColor = threatLevel === "HIGH" ? "text-cyber-red" : threatLevel === "MEDIUM" ? "text-cyber-amber" : "text-cyber-green";

  useEffect(() => {
    const interval = setInterval(() => {
      setAnomalyData((prev) => {
        const newPoint: AnomalyDataPoint = {
          timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
          score: Math.min(1, Math.max(0, 0.3 + Math.sin(Date.now() / 10000) * 0.15 + (Math.random() > 0.85 ? Math.random() * 0.4 : 0) + (Math.random() - 0.5) * 0.1)),
          threshold: 0.65,
        };
        return [...prev.slice(1), newPoint];
      });

      if (Math.random() > 0.6) {
        setAlerts((prev) => [generateNewAlert(), ...prev.slice(0, 19)]);
      }

      setTraffic(generateTrafficDistribution());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Total Nodes", value: totalNodes, icon: Network, color: "text-cyber-cyan" },
    { label: "Active Connections", value: activeConnections, icon: Activity, color: "text-cyber-green" },
    { label: "Anomalies", value: anomaliesDetected, icon: AlertTriangle, color: "text-cyber-red" },
    { label: "Threat Level", value: threatLevel, icon: Shield, color: threatColor },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground font-mono">Real-time network monitoring overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{stat.label}</p>
                  <p className={`text-2xl font-bold font-mono ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color} opacity-40`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Anomaly Time Series */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-cyber-cyan" />
              Anomaly Score Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={anomalyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 16%)" />
                <XAxis dataKey="timestamp" tick={{ fontSize: 10, fill: "hsl(215, 15%, 55%)" }} interval="preserveStartEnd" />
                <YAxis domain={[0, 1]} tick={{ fontSize: 10, fill: "hsl(215, 15%, 55%)" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(222, 25%, 9%)",
                    border: "1px solid hsl(220, 20%, 16%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <ReferenceLine y={0.65} stroke="hsl(0, 80%, 58%)" strokeDasharray="5 5" label={{ value: "Threshold", fill: "hsl(0, 80%, 58%)", fontSize: 10 }} />
                <Line type="monotone" dataKey="score" stroke="hsl(190, 85%, 55%)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Traffic Distribution */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Traffic Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={traffic} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={2} stroke="hsl(222, 25%, 9%)">
                  {traffic.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(222, 25%, 9%)",
                    border: "1px solid hsl(220, 20%, 16%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {traffic.map((t) => (
                <div key={t.name} className="flex items-center gap-1.5 text-xs">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                  <span className="text-muted-foreground">{t.name} ({t.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-cyber-amber" />
            Recent Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[240px]">
            <div className="space-y-2">
              {alerts.slice(0, 10).map((alert) => (
                <div key={alert.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border/50">
                  <div className={`h-2 w-2 rounded-full ${alert.severity === "critical" ? "bg-cyber-red animate-pulse-glow" : alert.severity === "warning" ? "bg-cyber-amber" : "bg-cyber-cyan"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{alert.attackType}</span>
                      <Badge variant="outline" className={`text-[10px] ${severityBadge[alert.severity]}`}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">
                      {alert.sourceIp} → {alert.destIp}
                    </p>
                  </div>
                  <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                    {alert.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
