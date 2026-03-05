// Mock data generator for Network Intrusion Detection

export type NodeStatus = "normal" | "suspicious" | "compromised";
export type Severity = "critical" | "warning" | "info";
export type AttackType = "DDoS" | "Port Scan" | "Brute Force" | "SQL Injection" | "Man-in-the-Middle" | "Phishing" | "Ransomware" | "Data Exfiltration";

export interface NetworkNode {
  id: string;
  ip: string;
  label: string;
  x: number;
  y: number;
  status: NodeStatus;
  anomalyScore: number;
  connections: number;
  communityId: number;
  type: "server" | "workstation" | "router" | "firewall" | "iot";
}

export interface NetworkEdge {
  source: string;
  target: string;
  weight: number;
  suspicious: boolean;
}

export interface Alert {
  id: string;
  timestamp: Date;
  sourceIp: string;
  destIp: string;
  attackType: AttackType;
  severity: Severity;
  confidence: number;
  description: string;
  resolved: boolean;
}

export interface Community {
  id: number;
  name: string;
  members: string[];
  memberCount: number;
  persistenceScore: number;
  anomalyDensity: number;
  color: string;
  createdAt: Date;
}

export interface AnomalyDataPoint {
  timestamp: string;
  score: number;
  threshold: number;
}

export interface TrafficDistribution {
  name: string;
  value: number;
  color: string;
}

export interface CommunityTimePoint {
  timestamp: string;
  [communityName: string]: string | number;
}

const randomIp = () =>
  `${Math.floor(Math.random() * 224) + 10}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;

const randomId = () => Math.random().toString(36).substring(2, 10);

const attackTypes: AttackType[] = ["DDoS", "Port Scan", "Brute Force", "SQL Injection", "Man-in-the-Middle", "Phishing", "Ransomware", "Data Exfiltration"];

const nodeTypes: NetworkNode["type"][] = ["server", "workstation", "router", "firewall", "iot"];

const communityColors = ["#06b6d4", "#f59e0b", "#ef4444", "#22c55e", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];

const communityNames = [
  "Core Infrastructure", "DMZ Cluster", "IoT Subnet", "Admin Network",
  "Guest VLAN", "Development Env", "Production DB", "Edge Nodes"
];

export function generateNodes(count: number = 30): NetworkNode[] {
  const nodes: NetworkNode[] = [];
  const cx = 400, cy = 300;

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
    const radius = 100 + Math.random() * 180;
    const status: NodeStatus = Math.random() > 0.85 ? "compromised" : Math.random() > 0.7 ? "suspicious" : "normal";

    nodes.push({
      id: `node-${i}`,
      ip: randomIp(),
      label: `Node-${i.toString().padStart(2, "0")}`,
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
      status,
      anomalyScore: status === "compromised" ? 0.7 + Math.random() * 0.3 : status === "suspicious" ? 0.4 + Math.random() * 0.3 : Math.random() * 0.3,
      connections: Math.floor(Math.random() * 8) + 1,
      communityId: Math.floor(Math.random() * 5),
      type: nodeTypes[Math.floor(Math.random() * nodeTypes.length)],
    });
  }
  return nodes;
}

export function generateEdges(nodes: NetworkNode[], density: number = 0.08): NetworkEdge[] {
  const edges: NetworkEdge[] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (Math.random() < density || nodes[i].communityId === nodes[j].communityId && Math.random() < 0.3) {
        edges.push({
          source: nodes[i].id,
          target: nodes[j].id,
          weight: Math.random(),
          suspicious: nodes[i].status !== "normal" || nodes[j].status !== "normal",
        });
      }
    }
  }
  return edges;
}

export function generateAlerts(count: number = 50): Alert[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const severity: Severity = Math.random() > 0.8 ? "critical" : Math.random() > 0.5 ? "warning" : "info";
    const attackType = attackTypes[Math.floor(Math.random() * attackTypes.length)];
    return {
      id: randomId(),
      timestamp: new Date(now - Math.random() * 86400000 * 3),
      sourceIp: randomIp(),
      destIp: randomIp(),
      attackType,
      severity,
      confidence: Math.round((0.5 + Math.random() * 0.5) * 100) / 100,
      description: `${attackType} detected from source with ${severity} severity. Anomaly confidence: ${(0.5 + Math.random() * 0.5).toFixed(2)}`,
      resolved: Math.random() > 0.6,
    };
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export function generateCommunities(count: number = 6): Community[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: communityNames[i] || `Community ${i}`,
    members: Array.from({ length: Math.floor(Math.random() * 8) + 3 }, () => randomIp()),
    memberCount: Math.floor(Math.random() * 15) + 3,
    persistenceScore: Math.round(Math.random() * 100) / 100,
    anomalyDensity: Math.round(Math.random() * 60) / 100,
    color: communityColors[i],
    createdAt: new Date(Date.now() - Math.random() * 86400000 * 30),
  }));
}

export function generateAnomalyTimeSeries(points: number = 60): AnomalyDataPoint[] {
  const now = Date.now();
  const threshold = 0.65;
  return Array.from({ length: points }, (_, i) => {
    const base = 0.3 + Math.sin(i / 10) * 0.15;
    const spike = Math.random() > 0.85 ? Math.random() * 0.4 : 0;
    return {
      timestamp: new Date(now - (points - i) * 60000).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      score: Math.min(1, Math.max(0, base + spike + (Math.random() - 0.5) * 0.1)),
      threshold,
    };
  });
}

export function generateTrafficDistribution(): TrafficDistribution[] {
  const normal = 60 + Math.random() * 15;
  const suspicious = 15 + Math.random() * 10;
  const malicious = 100 - normal - suspicious;
  return [
    { name: "Normal", value: Math.round(normal), color: "hsl(145, 70%, 50%)" },
    { name: "Suspicious", value: Math.round(suspicious), color: "hsl(38, 92%, 55%)" },
    { name: "Malicious", value: Math.round(malicious), color: "hsl(0, 80%, 58%)" },
  ];
}

export function generateCommunityTimeSeries(communities: Community[], points: number = 20): CommunityTimePoint[] {
  const now = Date.now();
  return Array.from({ length: points }, (_, i) => {
    const point: CommunityTimePoint = {
      timestamp: new Date(now - (points - i) * 3600000).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    };
    communities.forEach((c) => {
      point[c.name] = Math.max(0, c.memberCount + Math.floor((Math.random() - 0.5) * 6));
    });
    return point;
  });
}

// Simulate adding a new alert
export function generateNewAlert(): Alert {
  const severity: Severity = Math.random() > 0.7 ? "critical" : Math.random() > 0.4 ? "warning" : "info";
  const attackType = attackTypes[Math.floor(Math.random() * attackTypes.length)];
  return {
    id: randomId(),
    timestamp: new Date(),
    sourceIp: randomIp(),
    destIp: randomIp(),
    attackType,
    severity,
    confidence: Math.round((0.5 + Math.random() * 0.5) * 100) / 100,
    description: `${attackType} detected with ${severity} severity level`,
    resolved: false,
  };
}
