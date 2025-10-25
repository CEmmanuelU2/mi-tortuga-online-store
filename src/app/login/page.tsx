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
      <Card className="w-full max-w-md">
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
            <Button className="w-full mt-4">Iniciar Sesión</Button>
        </CardContent>

        <Separator className="my-0 mb-6" />

        <CardContent>
            <p className="text-center text-sm text-muted-foreground mb-4">O continúa con</p>
             <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="p-2">
                    <GoogleIcon className="h-6 w-6" />
                </Button>
                <Button variant="outline" className="p-2">
                    <FacebookIcon className="h-6 w-6" />
                </Button>
                <Button variant="outline" className="p-2">
                    <OuthookIcon className="h-6 w-6" />
                </Button>
            </div>
        </CardContent>

        <CardFooter className="flex-col gap-4">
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
