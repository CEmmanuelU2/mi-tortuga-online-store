'use client';

import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import imageCompression from 'browser-image-compression';

/**
 * Compresses and uploads a user's profile picture.
 * @param file The image file to upload.
 * @param userId The UID of the user.
 * @returns The public download URL of the uploaded image.
 */
export async function uploadProfilePicture(file: File, userId: string): Promise<string> {
  // Get storage instance inside the function to ensure Firebase is initialized.
  const storage = getStorage();

  // 1. Define compression options
  const options = {
    maxSizeMB: 0.5, // (max file size in MB)
    maxWidthOrHeight: 1024, // (max width or height in pixels)
    useWebWorker: true,
  };

  try {
    // 2. Compress the image
    console.log(`Original file size: ${file.size / 1024 / 1024} MB`);
    const compressedFile = await imageCompression(file, options);
    console.log(`Compressed file size: ${compressedFile.size / 1024 / 1024} MB`);

    // 3. Create a storage reference
    const filePath = `profile-pictures/${userId}/${Date.now()}-${compressedFile.name}`;
    const storageRef = ref(storage, filePath);

    // 4. Upload the compressed file
    const snapshot = await uploadBytes(storageRef, compressedFile);
    console.log('Uploaded a blob or file!', snapshot);

    // 5. Get the download URL
    const downloadURL = await getDownloadURL(snapshot.ref);
    console.log('File available at', downloadURL);

    return downloadURL;
  } catch (error) {
    console.error('Error uploading product image:', error);
    throw new Error('Failed to upload image.');
  }
}
