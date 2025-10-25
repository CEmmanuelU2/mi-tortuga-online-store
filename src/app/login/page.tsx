import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import { GoogleIcon } from "@/components/icons/google";
import { FacebookIcon } from "@/components/icons/facebook";
import { OuthookIcon } from "@/components/icons/outhook";

export const metadata: Metadata = {
    title: "Login - Mi Tortuga Online",
    description: "Access your account.",
};

export default function LoginPage() {
  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Bienvenido de Vuelta</CardTitle>
          <CardDescription>Ingresa tus credenciales para acceder a tu cuenta.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input id="password" type="password" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full">Iniciar Sesión</Button>
            <Separator className="my-4" />
             <div className="grid grid-cols-3 gap-2">
                <Button variant="outline">
                    <GoogleIcon className="h-5 w-5" />
                </Button>
                <Button variant="outline">
                    <FacebookIcon className="h-5 w-5" />
                </Button>
                <Button variant="outline">
                    <OuthookIcon className="h-5 w-5" />
                </Button>
            </div>
          <div className="text-center text-sm text-muted-foreground">
            ¿No tienes una cuenta?{' '}
            <Button variant="link" asChild className="p-0">
                <Link href="/register">
                Regístrate
                </Link>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
