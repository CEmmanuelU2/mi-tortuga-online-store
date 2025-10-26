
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
import { useAuth, useFirestore } from "@/firebase";
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, FacebookAuthProvider, OAuthProvider, signInWithPopup, UserCredential } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { doc, setDoc } from "firebase/firestore";

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const createUserProfileDocument = async (userCredential: UserCredential) => {
    if (!firestore) return;
    const user = userCredential.user;
    const userRef = doc(firestore, "users", user.uid);
    const userData = {
      uid: user.uid,
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      providerId: userCredential.providerId || 'password',
      createdAt: new Date().toISOString(),
      role: 'user', // Asignar rol 'user' por defecto
    };
    await setDoc(userRef, userData, { merge: true });
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    if (!auth) return;
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, {
        displayName: name,
      });
      await createUserProfileDocument(userCredential);
      router.push('/');
    } catch (error: any) {
      console.error(error);
      setError("No se pudo crear la cuenta. El correo puede que ya esté en uso.");
       toast({
        variant: "destructive",
        title: "Error al registrarse",
        description: "No se pudo crear la cuenta. El correo puede que ya esté en uso.",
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
      const userCredential = await signInWithPopup(auth, provider);
      await createUserProfileDocument(userCredential);
      router.push('/');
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
          <CardTitle className="text-2xl font-headline">Crear una Cuenta</CardTitle>
          <CardDescription>Únete a nuestra comunidad de amantes de las tortugas.</CardDescription>
        </CardHeader>
        <form onSubmit={handleRegister}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nombre</Label>
              <Input id="name" placeholder="Leonardo" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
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
              {isLoading ? "Creando..." : "Crear Cuenta"}
            </Button>
          </CardContent>
        </form>

        <Separator className="my-0 mb-6" />

        <CardContent>
            <p className="text-center text-sm text-muted-foreground mb-4">O regístrate con</p>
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
            ¿Ya tienes una cuenta?{' '}
             <Button variant="link" asChild className="p-0">
                <Link href="/login">
                Iniciar Sesión
                </Link>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

    