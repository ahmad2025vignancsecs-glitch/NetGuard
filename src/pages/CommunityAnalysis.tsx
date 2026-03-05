import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  generateCommunities,
  generateCommunityTimeSeries,
} from "@/lib/mockData";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Users, TrendingUp, AlertTriangle } from "lucide-react";

export default function CommunityAnalysis() {
  const communities = useMemo(() => generateCommunities(6), []);
  const timeData = useMemo(() => generateCommunityTimeSeries(communities, 20), [communities]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Community Analysis</h1>
        <p className="text-sm text-muted-foreground font-mono">Temporal community persistence and structure</p>
      </div>

      {/* Temporal Chart */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-cyber-cyan" />
            Community Evolution Over Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={timeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 16%)" />
              <XAxis dataKey="timestamp" tick={{ fontSize: 10, fill: "hsl(215, 15%, 55%)" }} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(215, 15%, 55%)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222, 25%, 9%)",
                  border: "1px solid hsl(220, 20%, 16%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              {communities.map((c) => (
                <Area
                  key={c.id}
                  type="monotone"
                  dataKey={c.name}
                  stackId="1"
                  fill={c.color}
                  stroke={c.color}
                  fillOpacity={0.4}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Community Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {communities.map((community) => (
          <Card key={community.id} className="bg-card border-border">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: community.color }} />
                <CardTitle className="text-sm">{community.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Users className="h-3 w-3" /> Members
                </span>
                <span className="font-mono text-foreground">{community.memberCount}</span>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Persistence</span>
                  <span className="font-mono text-foreground">{(community.persistenceScore * 100).toFixed(0)}%</span>
                </div>
                <Progress value={community.persistenceScore * 100} className="h-1.5" />
              </div>
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" /> Anomaly Density
                  </span>
                  <span className="font-mono text-foreground">{(community.anomalyDensity * 100).toFixed(0)}%</span>
                </div>
                <Progress
                  value={community.anomalyDensity * 100}
                  className="h-1.5"
                />
              </div>
              <div className="text-[10px] text-muted-foreground font-mono pt-1 border-t border-border">
                {community.members.slice(0, 3).join(", ")}
                {community.members.length > 3 && ` +${community.members.length - 3} more`}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
