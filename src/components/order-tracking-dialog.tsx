'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Order } from "@/lib/types";
import { CheckCircle, Circle, Dot } from "lucide-react";

interface OrderTrackingDialogProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

const getStatusIcon = (status: string, isCurrent: boolean) => {
    if (isCurrent) {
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

  const trackingHistory = [...(order.trackingHistory || [])].reverse();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-headline">Seguimiento del Pedido: {order.id}</DialogTitle>
          <DialogDescription>
            Estado actual: <span className="font-semibold text-primary">{order.status}</span>
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-4 -mr-4">
            <div className="space-y-8 relative">
              {/* Vertical line */}
              <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border -translate-x-1/2" />
              
              {trackingHistory.map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  {/* Icon Column */}
                  <div className="z-10 bg-background flex-shrink-0">
                    {getStatusIcon(item.status, index === 0)}
                  </div>
                  {/* Text Column */}
                  <div className="flex-1 -mt-1.5">
                    <p className={`font-semibold ${index === 0 ? 'text-primary' : ''}`}>{item.status}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(item.date).toLocaleDateString('es-GT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} | {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
