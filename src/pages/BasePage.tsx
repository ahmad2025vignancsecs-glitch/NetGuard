import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function BasePage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Base Page</h1>
        <p className="text-muted-foreground">A starting point for new pages and components.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Example Card 1</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">This is an example card on the base page.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status Badges</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-cyber-green/20 text-cyber-green border-cyber-green/30">
              Normal
            </Badge>
            <Badge variant="outline" className="bg-cyber-amber/20 text-cyber-amber border-cyber-amber/30">
              Suspicious
            </Badge>
            <Badge variant="outline" className="bg-cyber-red/20 text-cyber-red border-cyber-red/30">
              Compromised
            </Badge>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
            <CardContent className="p-8 text-center">
                <p className="text-sm text-muted-foreground">This card is based on the provided snippet.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
