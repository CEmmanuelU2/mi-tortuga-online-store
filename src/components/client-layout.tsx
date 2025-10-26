"use client";

import { Footer } from "./footer";
import Header from "./header";
import { LiveChatWidget } from "./live-chat-widget";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <LiveChatWidget />
    </div>
  );
}
