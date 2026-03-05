import { useState, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { generateNodes, generateEdges, type NetworkNode } from "@/lib/mockData";
import { X } from "lucide-react";

const statusColors: Record<string, string> = {
  normal: "hsl(145, 70%, 50%)",
  suspicious: "hsl(38, 92%, 55%)",
  compromised: "hsl(0, 80%, 58%)",
};

const statusGlow: Record<string, string> = {
  normal: "drop-shadow(0 0 4px hsl(145, 70%, 50%))",
  suspicious: "drop-shadow(0 0 6px hsl(38, 92%, 55%))",
  compromised: "drop-shadow(0 0 8px hsl(0, 80%, 58%))",
};

export default function NetworkTopology() {
  const nodes = useMemo(() => generateNodes(25), []);
  const edges = useMemo(() => generateEdges(nodes, 0.07), [nodes]);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const handleNodeClick = useCallback((node: NetworkNode) => {
    setSelectedNode(node);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Network Topology</h1>
        <p className="text-sm text-muted-foreground font-mono">Interactive network graph visualization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3 bg-card border-border overflow-hidden">
          <CardContent className="p-0 relative">
            <svg viewBox="0 0 800 600" className="w-full h-[500px]" style={{ background: "hsl(222, 30%, 6%)" }}>
              {/* Grid */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(220, 20%, 12%)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="800" height="600" fill="url(#grid)" />

              {/* Edges */}
              {edges.map((edge, i) => {
                const s = nodeMap.get(edge.source);
                const t = nodeMap.get(edge.target);
                if (!s || !t) return null;
                return (
                  <line
                    key={i}
                    x1={s.x} y1={s.y}
                    x2={t.x} y2={t.y}
                    stroke={edge.suspicious ? "hsl(38, 92%, 55%)" : "hsl(220, 20%, 25%)"}
                    strokeWidth={edge.suspicious ? 1.5 : 0.8}
                    opacity={edge.suspicious ? 0.6 : 0.3}
                  />
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => (
                <g key={node.id} onClick={() => handleNodeClick(node)} className="cursor-pointer">
                  <circle
                    cx={node.x} cy={node.y} r={node.status === "compromised" ? 10 : 7}
                    fill={statusColors[node.status]}
                    opacity={0.9}
                    style={{ filter: statusGlow[node.status] }}
                  >
                    {node.status === "compromised" && (
                      <animate attributeName="opacity" values="0.9;0.5;0.9" dur="2s" repeatCount="indefinite" />
                    )}
                  </circle>
                  <text
                    x={node.x} y={node.y + 18}
                    textAnchor="middle" fontSize="8"
                    fill="hsl(215, 15%, 55%)"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.ip.split(".").slice(2).join(".")}
                  </text>
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 flex gap-4 bg-card/80 backdrop-blur-sm rounded-lg p-2 border border-border">
              {(["normal", "suspicious", "compromised"] as const).map((status) => (
                <div key={status} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: statusColors[status] }} />
                  {status}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Node Details Panel */}
        <div>
          {selectedNode ? (
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Node Details</CardTitle>
                  <button onClick={() => setSelectedNode(null)} className="text-muted-foreground hover:text-foreground">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">IP Address</p>
                  <p className="text-sm font-mono text-foreground">{selectedNode.ip}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Status</p>
                  <Badge variant="outline" className={
                    selectedNode.status === "compromised" ? "bg-cyber-red/20 text-cyber-red border-cyber-red/30" :
                    selectedNode.status === "suspicious" ? "bg-cyber-amber/20 text-cyber-amber border-cyber-amber/30" :
                    "bg-cyber-green/20 text-cyber-green border-cyber-green/30"
                  }>
                    {selectedNode.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Type</p>
                  <p className="text-sm text-foreground capitalize">{selectedNode.type}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Anomaly Score</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${selectedNode.anomalyScore * 100}%`,
                          backgroundColor: selectedNode.anomalyScore > 0.7 ? "hsl(0, 80%, 58%)" : selectedNode.anomalyScore > 0.4 ? "hsl(38, 92%, 55%)" : "hsl(145, 70%, 50%)",
                        }}
                      />
                    </div>
                    <span className="text-xs font-mono text-foreground">{(selectedNode.anomalyScore * 100).toFixed(0)}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Connections</p>
                  <p className="text-sm font-mono text-foreground">{selectedNode.connections}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Community</p>
                  <p className="text-sm text-foreground">Community {selectedNode.communityId}</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="p-8 text-center">
                <p className="text-sm text-muted-foreground">Click a node to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
