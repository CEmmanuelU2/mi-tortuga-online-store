import Link from "next/link";
import { Logo } from "./logo";
import { Github, Twitter, Youtube } from "lucide-react";
import { Button } from "./ui/button";

const footerNavs = [
    { href: '/', name: 'Inicio' },
    { href: '/products', name: 'Productos' },
    { href: '/account', name: 'Mi Cuenta' },
    { href: '/faq', name: 'Preguntas Frecuentes' },
];

const legalNavs = [
    { href: '/terms-and-conditions', name: 'Términos' },
    { href: '/privacy-policy', name: 'Privacidad' },
];

export function Footer() {
    return (
        <footer className="bg-muted/40 border-t">
            <div className="container mx-auto px-4 py-10">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <Logo />
                            <span className="font-bold font-headline text-lg">Mi Tortuga</span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-xs">
                            Dedicados a la salud y felicidad de tus compañeras con caparazón.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-semibold mb-3">Enlaces Rápidos</h4>
                            <ul className="space-y-2">
                                {footerNavs.map((item) => (
                                    <li key={item.name}>
                                        <Link href={item.href} className="text-muted-foreground hover:text-primary text-sm transition-colors">
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-3">Legal</h4>
                             <ul className="space-y-2">
                                {legalNavs.map((item) => (
                                    <li key={item.name}>
                                        <Link href={item.href} className="text-muted-foreground hover:text-primary text-sm transition-colors">
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    
                    <div className="md:ml-auto">
                        <h4 className="font-semibold mb-3">Síguenos</h4>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" asChild>
                                <Link href="#" aria-label="Twitter"><Twitter className="w-5 h-5" /></Link>
                            </Button>
                             <Button variant="ghost" size="icon" asChild>
                                <Link href="#" aria-label="Github"><Github className="w-5 h-5" /></Link>
                            </Button>
                             <Button variant="ghost" size="icon" asChild>
                                <Link href="#" aria-label="YouTube"><Youtube className="w-5 h-5" /></Link>
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="mt-10 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Mi Tortuga Online. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

    