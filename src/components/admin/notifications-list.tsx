
'use client';

import { useState } from "react";
import type { Notification } from "@/lib/types";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Bell, Check, Trash2, AlertTriangle, ShoppingCart, Settings, Archive } from 'lucide-react';
import { cn } from "@/lib/utils";
import Link from "next/link";
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface NotificationsListProps {
    initialNotifications: Notification[];
}

const notificationIcons = {
    low_stock: <AlertTriangle className="h-5 w-5 text-destructive" />,
    new_order: <ShoppingCart className="h-5 w-5 text-blue-500" />,
    system: <Settings className="h-5 w-5 text-gray-500" />
}

export function NotificationsList({ initialNotifications }: NotificationsListProps) {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [notificationToDelete, setNotificationToDelete] = useState<string | null>(null);

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const handleMarkAsRead = (id: string) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
    };

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(n => ({...n, isRead: true})));
    };

    const handleDeleteNotification = (id: string) => {
        setNotifications(notifications.filter(n => n.id !== id));
        setNotificationToDelete(null);
    }
    
    if (notifications.length === 0) {
        return (
            <Card>
                <CardContent className="p-10 text-center">
                    <Bell className="h-12 w-12 mx-auto text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Todo al día</h3>
                    <p className="text-muted-foreground mt-1">No tienes notificaciones nuevas.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <>
            <div className="flex justify-end mb-4">
                <Button variant="outline" onClick={handleMarkAllAsRead} disabled={unreadCount === 0}>
                    <Check className="mr-2 h-4 w-4" />
                    Marcar todas como leídas
                </Button>
            </div>
            <Card>
                <CardContent className="p-0">
                    <div className="divide-y divide-border">
                        {notifications.map(notification => (
                            <div key={notification.id} className={cn(
                                "flex items-start gap-4 p-4",
                                !notification.isRead && "bg-primary/5"
                            )}>
                                <div className="mt-1">
                                    {notificationIcons[notification.type] || <Bell />}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-semibold">{notification.title}</h4>
                                        {!notification.isRead && (
                                            <div className="h-2 w-2 rounded-full bg-accent mt-1.5" />
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                                    <div className="text-xs text-muted-foreground mt-2 flex items-center gap-4">
                                        <span>
                                            {formatDistanceToNow(new Date(notification.date), { addSuffix: true, locale: es })}
                                        </span>
                                         {notification.productId && (
                                            <Button variant="link" asChild className="p-0 h-auto">
                                                <Link href={`/admin/inventory/edit/${notification.productId}`}>
                                                    Ver Producto
                                                </Link>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1">
                                    { !notification.isRead &&
                                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleMarkAsRead(notification.id)}>
                                            <Check className="h-4 w-4" />
                                            <span className="sr-only">Marcar como leída</span>
                                        </Button>
                                    }
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => setNotificationToDelete(notification.id)}>
                                        <Trash2 className="h-4 w-4" />
                                        <span className="sr-only">Eliminar</span>
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <AlertDialog open={!!notificationToDelete} onOpenChange={(open) => !open && setNotificationToDelete(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                        <AlertDialogDescription>
                        Esta acción no se puede deshacer. Esto eliminará la notificación permanentemente.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteNotification(notificationToDelete!)} className="bg-destructive hover:bg-destructive/90">
                        Eliminar
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
