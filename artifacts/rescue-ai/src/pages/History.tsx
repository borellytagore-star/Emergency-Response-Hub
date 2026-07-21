import { useListHistory, useDeleteHistory, getListHistoryQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2, Calendar, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function History() {
  const { data: history, isLoading } = useListHistory();
  const deleteHistoryMut = useDeleteHistory();
  const queryClient = useQueryClient();

  const handleDelete = (id: number) => {
    deleteHistoryMut.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListHistoryQueryKey() });
      }
    });
  };

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case "Low": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "Medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "High": return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
      case "Critical": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default: return "bg-secondary text-foreground";
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Emergency History</h1>
        <p className="text-muted-foreground text-lg">Log of past analysis and actions taken.</p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="h-32 bg-muted animate-pulse border-border" />
          ))}
        </div>
      ) : !history || history.length === 0 ? (
        <div className="text-center py-20 px-6 border-2 border-dashed border-border rounded-2xl bg-secondary/20">
          <ShieldAlert className="h-12 w-12 mx-auto text-muted-foreground opacity-50 mb-4" />
          <h3 className="text-xl font-bold mb-2">No history recorded</h3>
          <p className="text-muted-foreground max-w-sm mx-auto">Your emergency analysis logs will appear here for future reference.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((record) => (
            <Card key={record.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className={`font-bold border-transparent px-2.5 py-0.5 ${getSeverityColor(record.severity)}`}>
                    {record.severity}
                  </Badge>
                  <span className="text-sm font-medium text-muted-foreground flex items-center">
                    <Calendar className="mr-1 h-3 w-3" />
                    {format(new Date(record.createdAt), "MMM d, yyyy • h:mm a")}
                  </span>
                </div>
                <h3 className="text-xl font-bold leading-tight">{record.emergencyType}</h3>
                {record.category && <p className="text-sm text-muted-foreground">{record.category}</p>}
              </div>
              
              <div className="flex items-center gap-6 justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 border-border">
                <div className="text-sm">
                  <p className="text-muted-foreground mb-0.5">AI Confidence</p>
                  <p className="font-bold text-lg leading-none">{(record.confidence * 100).toFixed(0)}%</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors h-10 w-10 rounded-full"
                  onClick={() => handleDelete(record.id)}
                  disabled={deleteHistoryMut.isPending}
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
