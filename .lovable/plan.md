

## Network Intrusion Detection Monitoring Console

A real-time monitoring UI for network anomaly detection with topology visualization, alerts, and temporal community analysis — using simulated/mock data.

### Pages & Layout

- **Sidebar navigation** with sections: Dashboard, Network Topology, Alerts, Community Analysis, Settings
- **Dark theme by default** (fits a security/monitoring aesthetic)

### 1. Dashboard (Home)
- **Live stats cards**: Total nodes, active connections, anomalies detected, threat level gauge
- **Time-series chart** (Recharts): Anomaly score over time with threshold line
- **Recent alerts feed**: Scrollable list of latest detected intrusions with severity badges (critical/warning/info)
- **Network health donut chart**: Normal vs. suspicious vs. malicious traffic distribution

### 2. Network Topology View
- **Interactive node-link graph** rendered with SVG/Canvas showing network nodes and edges
- Nodes color-coded by status (normal = green, suspicious = yellow, compromised = red)
- Click a node to see details panel: IP, connections, anomaly score, community membership
- Animated edges to simulate real-time traffic flow

### 3. Alerts & Anomalies
- **Filterable table** of detected anomalies: timestamp, source IP, destination IP, attack type, severity, confidence score
- Filters by severity, time range, attack type
- Click to expand with detailed anomaly breakdown

### 4. Community Analysis
- **Temporal community persistence chart**: Stacked area chart showing how communities evolve over time
- **Community cards**: Each detected community with member count, persistence score, and anomaly density
- **Community comparison view**: Side-by-side metrics for selected communities

### 5. Settings
- Configure alert thresholds, detection sensitivity slider, notification preferences (UI-only)

### Data Simulation
- Mock data generator that produces realistic network traffic data with periodic anomaly injection
- Simulated real-time updates using intervals to animate charts and feeds
- Randomized community structures that shift over time

### Design
- Dark mode with accent colors: cyan/blue for normal, amber for warnings, red for critical
- Monospace fonts for IPs and technical data
- Subtle animations for real-time feel (pulsing nodes, streaming alerts)

