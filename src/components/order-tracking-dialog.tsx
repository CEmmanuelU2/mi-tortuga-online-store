
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Order, TrackingHistoryItem } from "@/lib/types";
import { CheckCircle, Circle, Dot } from "lucide-react";

interface OrderTrackingDialogProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

const getStatusIcon = (status: string, isFirst: boolean) => {
    if (isFirst) {
        if (status === "Entregado") {
            return <CheckCircle className="size-6 text-green-500 bg-background" />;
        }
        return <Circle className="size-6 text-primary fill-primary bg-background" />;
    }
    if (status === "Entregado") {
        return <CheckCircle className="size-4 text-green-500 bg-background" />;
    }
    return <Dot className="size-6 text-muted-foreground" />;
};


export function OrderTrackingDialog({ order, isOpen, onClose }: OrderTrackingDialogProps) {
  if (!order) return null;

  const trackingHistory = [...order.trackingHistory].reverse();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">Seguimiento del Pedido: {order.id}</DialogTitle>
          <DialogDescription>
            Estado actual: <span className="font-semibold text-primary">{order.status}</span>
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4 -mr-4">
          <div className="relative pl-6">
            {/* Vertical line */}
            <div className="absolute left-[35px] top-0 h-full w-0.5 bg-border -translate-x-1/2" />
            
            <div className="space-y-8">
              {trackingHistory.map((item, index) => (
                <div key={index} className="relative flex gap-4">
                  <div className="absolute left-6 top-1 -translate-x-1/2 z-10">
                    {getStatusIcon(item.status, index === 0)}
                  </div>
                  <div className="flex-1">
                    <p className={`font-semibold ${index === 0 ? 'text-primary' : ''}`}>{item.status}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(item.date).toLocaleDateString('es-GT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} | {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
