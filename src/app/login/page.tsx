'use client';

import { useState } from "react";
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
import { Separator } from "@/components/ui/separator";
import { GoogleIcon } from "@/components/icons/google";
import { FacebookIcon } from "@/components/icons/facebook";
import { MicrosoftIcon } from "@/components/icons/microsoft";
import { useAuth } from "@/firebase";
import { signInWithEmailAndPassword, GoogleAuthProvider, FacebookAuthProvider, OAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const auth = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/';

  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    if (!auth) return;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push(redirectUrl);
    } catch (error: any) {
      let errorMessage = "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.";
      // Specific error handling for invalid credentials
      if (error.code === 'auth/invalid-credential') {
        errorMessage = "El correo electrónico o la contraseña no son correctos. Por favor, verifica tus credenciales.";
      } else {
        // Log other unexpected errors to the console for debugging
        console.error("Login Error:", error);
      }
      
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Error al iniciar sesión",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSignIn = async (provider: GoogleAuthProvider | FacebookAuthProvider | OAuthProvider) => {
    setIsLoading(true);
    setError(null);
    if (!auth) return;
    try {
      await signInWithPopup(auth, provider);
      router.push(redirectUrl);
    } catch (error: any) {
      console.error(error);
      let errorMessage = "No se pudo iniciar sesión. Por favor, inténtalo de nuevo.";
      if (error.code === 'auth/account-exists-with-different-credential') {
        errorMessage = "Ya existe una cuenta con el mismo correo electrónico pero con un método de inicio de sesión diferente.";
      }
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Error de autenticación",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => handleSocialSignIn(new GoogleAuthProvider());
  const handleFacebookSignIn = () => handleSocialSignIn(new FacebookAuthProvider());
  const handleMicrosoftSignIn = () => handleSocialSignIn(new OAuthProvider('microsoft.com'));


  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Bienvenido de Vuelta</CardTitle>
          <CardDescription>Ingresa tus credenciales para acceder a tu cuenta.</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button className="w-full mt-4" disabled={isLoading}>
              {isLoading ? "Iniciando..." : "Iniciar Sesión"}
            </Button>
          </CardContent>
        </form>

        <Separator className="my-0 mb-6" />

        <CardContent>
            <p className="text-center text-sm text-muted-foreground mb-4">O continúa con</p>
             <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="p-2" onClick={handleGoogleSignIn} disabled={isLoading}>
                    <GoogleIcon className="h-6 w-6" />
                </Button>
                <Button variant="outline" className="p-2" onClick={handleFacebookSignIn} disabled={isLoading}>
                    <FacebookIcon className="h-6 w-6" />
                </Button>
                <Button variant="outline" className="p-2" onClick={handleMicrosoftSignIn} disabled={isLoading}>
                    <MicrosoftIcon className="h-6 w-6" />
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
