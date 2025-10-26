'use client';

import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import imageCompression from 'browser-image-compression';
import { initializeFirebase } from '@/firebase';

// Get storage instance once.
// We get the firebaseApp instance to ensure we can initialize storage correctly.
const { firebaseApp } = initializeFirebase();
const storage = getStorage(firebaseApp);


/**
 * Compresses and uploads a user's profile picture.
 * @param file The image file to upload.
 * @param userId The UID of the user.
 * @returns The public download URL of the uploaded image.
 */
export async function uploadProfilePicture(file: File, userId: string): Promise<string> {
  const options = {
    maxSizeMB: 0.5,
    maxWidthOrHeight: 1024,
    useWebWorker: true,
  };

  try {
    const compressedFile = await imageCompression(file, options);
    const filePath = `profile-pictures/${userId}/${Date.now()}-${compressedFile.name}`;
    const storageRef = ref(storage, filePath);
    
    await uploadBytes(storageRef, compressedFile);
    const downloadURL = await getDownloadURL(storageRef);

    return downloadURL;
  } catch (error) {
    console.error('Error uploading profile picture:', error);
    throw new Error('Failed to upload image.');
  }
}

/**
 * Compresses and uploads a product image.
 * @param file The image file to upload.
 * @param productId An identifier for the product.
 * @returns The public download URL of the uploaded image.
 */
export async function uploadProductImage(file: File, productId: string): Promise<string> {
    const options = {
        maxSizeMB: 1, // Allow slightly larger images for products
        maxWidthOrHeight: 1920,
        useWebWorker: true,
    };

    try {
        const compressedFile = await imageCompression(file, options);
        const filePath = `product-images/${productId}/${Date.now()}-${compressedFile.name}`;
        const storageRef = ref(storage, filePath);

        await uploadBytes(storageRef, compressedFile);
        const downloadURL = await getDownloadURL(storageRef);
        
        return downloadURL;
    } catch (error) {
        console.error('Error uploading product image:', error);
        throw new Error('Failed to upload product image.');
    }
}
