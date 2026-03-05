import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { generateAlerts, type Alert, type Severity, type AttackType } from "@/lib/mockData";
import { ChevronDown, ChevronUp, Filter } from "lucide-react";

const severityBadge: Record<string, string> = {
  critical: "bg-cyber-red/20 text-cyber-red border-cyber-red/30",
  warning: "bg-cyber-amber/20 text-cyber-amber border-cyber-amber/30",
  info: "bg-cyber-cyan/20 text-cyber-cyan border-cyber-cyan/30",
};

export default function Alerts() {
  const allAlerts = useMemo(() => generateAlerts(50), []);
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [attackFilter, setAttackFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return allAlerts.filter((a) => {
      if (severityFilter !== "all" && a.severity !== severityFilter) return false;
      if (attackFilter !== "all" && a.attackType !== attackFilter) return false;
      return true;
    });
  }, [allAlerts, severityFilter, attackFilter]);

  const attackTypes = [...new Set(allAlerts.map((a) => a.attackType))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Alerts & Anomalies</h1>
        <p className="text-sm text-muted-foreground font-mono">Detected network intrusion events</p>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardContent className="p-4 flex flex-wrap gap-4 items-center">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="info">Info</SelectItem>
            </SelectContent>
          </Select>
          <Select value={attackFilter} onValueChange={setAttackFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Attack Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {attackTypes.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="text-xs text-muted-foreground ml-auto">{filtered.length} results</span>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">Timestamp</TableHead>
                <TableHead>Source IP</TableHead>
                <TableHead>Dest IP</TableHead>
                <TableHead>Attack Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((alert) => (
                <>
                  <TableRow key={alert.id} className="cursor-pointer" onClick={() => setExpandedId(expandedId === alert.id ? null : alert.id)}>
                    <TableCell className="font-mono text-xs">{alert.timestamp.toLocaleString()}</TableCell>
                    <TableCell className="font-mono text-xs">{alert.sourceIp}</TableCell>
                    <TableCell className="font-mono text-xs">{alert.destIp}</TableCell>
                    <TableCell className="text-sm">{alert.attackType}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] ${severityBadge[alert.severity]}`}>
                        {alert.severity}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{(alert.confidence * 100).toFixed(0)}%</TableCell>
                    <TableCell>
                      {expandedId === alert.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </TableCell>
                  </TableRow>
                  {expandedId === alert.id && (
                    <TableRow key={`${alert.id}-detail`}>
                      <TableCell colSpan={7} className="bg-secondary/20">
                        <div className="p-3 space-y-2">
                          <p className="text-sm text-foreground">{alert.description}</p>
                          <div className="flex gap-4 text-xs text-muted-foreground">
                            <span>Status: {alert.resolved ? "Resolved" : "Active"}</span>
                            <span>ID: {alert.id}</span>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
