
"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, User, Shield } from "lucide-react";
import { Logo } from "./logo";
import { CartSheet } from "./cart-sheet";
import { useAuth, useUser } from "@/firebase";
import { useRouter } from "next/navigation";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/products", label: "Productos" },
  { href: "/faq", label: "Preguntas Frecuentes" },
];

const adminEmail = "mitortugaadmin@gmail.com";

export default function Header() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
      router.push("/");
    }
  };

  const isAdmin = user?.email === adminEmail;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="mr-6 hidden md:flex">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
            <span className="font-bold font-headline">Mi Tortuga</span>
          </Link>
        </div>

        {/* Mobile Nav */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col gap-6 pt-6">
              <Link href="/" className="flex items-center gap-2">
                <Logo />
                <span className="font-bold font-headline">Mi Tortuga</span>
              </Link>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
                {user && (
                   <Link
                    href="/account"
                    className="text-lg font-medium text-muted-foreground hover:text-foreground"
                  >
                    Mi Cuenta
                  </Link>
                )}
                 {isAdmin && (
                  <Link href="/admin" className="flex items-center gap-2 text-lg font-medium text-primary hover:text-primary/90">
                    <Shield size={18}/>
                    Admin
                  </Link>
                )}
              </nav>
            </div>
          </SheetContent>
        </Sheet>
        
        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-muted-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
              <Link href="/admin" className="flex items-center gap-1 font-medium text-primary transition-colors hover:text-primary/80">
                <Shield size={16} />
                Admin
              </Link>
            )}
        </nav>
        
        <div className="flex flex-1 items-center justify-end gap-2">
          {!isUserLoading && (
            <>
              {user ? (
                <>
                  <Link href="/account" className="hidden md:inline-flex">
                    <Button variant="ghost">Mi Cuenta</Button>
                  </Link>
                  <Button variant="outline" onClick={handleSignOut} className="hidden md:inline-flex">Cerrar Sesión</Button>
                  <Link href="/account" className="md:hidden">
                    <Button variant="ghost" size="icon">
                        <User className="h-5 w-5" />
                        <span className="sr-only">Cuenta</span>
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/login" className="md:hidden">
                      <Button variant="ghost" size="icon">
                          <User className="h-5 w-5" />
                          <span className="sr-only">Cuenta</span>
                      </Button>
                  </Link>
                  <Link href="/login" className="hidden md:inline-flex">
                      <Button variant="ghost">Iniciar Sesión</Button>
                  </Link>
                  <Link href="/register" className="hidden md:inline-flex">
                      <Button>Registrarse</Button>
                  </Link>
                </>
              )}
            </>
          )}
           <CartSheet />
        </div>
      </div>
    </header>
  );
}
