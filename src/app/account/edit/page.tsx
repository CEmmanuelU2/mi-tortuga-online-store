'use client';

import { EditProfileForm } from "@/components/edit-profile-form";
import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Metadata } from "next";

export default function EditAccountPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login?redirect=/account/edit');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12 text-center">
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-3xl">
        <div className="mb-8">
             <h1 className="text-4xl font-headline font-bold">Editar Perfil</h1>
             <p className="text-muted-foreground mt-2">Gestiona la información de tu cuenta y tus datos de envío.</p>
        </div>
        <EditProfileForm currentUser={user} />
    </div>
  );
}
