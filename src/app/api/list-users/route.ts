// src/app/api/list-users/route.ts
import { NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { cookies } from 'next/headers';

// IMPORTANT: Replace with your actual service account credentials
// You can get this from your Firebase project settings
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : null;

// Initialize Firebase Admin SDK if not already initialized
if (!getApps().length) {
  if (!serviceAccount) {
    throw new Error('Firebase service account credentials are not set in environment variables.');
  }
  initializeApp({
    credential: cert(serviceAccount),
  });
}

const adminAuth = getAuth();
const db = getFirestore();

const ADMIN_EMAIL = 'mitortugaadmin@gmail.com';

export async function GET() {
  try {
    // 1. Verify the user's session token from the cookie
    const sessionCookie = cookies().get('session')?.value;
    if (!sessionCookie) {
      return NextResponse.json({ error: 'Unauthorized: No session cookie' }, { status: 401 });
    }

    const decodedToken = await adminAuth.verifySessionCookie(sessionCookie, true);

    // 2. Check if the authenticated user is an administrator
    if (decodedToken.email !== ADMIN_EMAIL) {
      return NextResponse.json({ error: 'Forbidden: User is not an admin' }, { status: 403 });
    }

    // 3. Fetch all users from Firebase Auth
    const listUsersResult = await adminAuth.listUsers(1000);
    const authUsers = listUsersResult.users;

    // 4. Fetch corresponding user profiles from Firestore to get their roles
    const userIds = authUsers.map(user => user.uid);
    const userDocs = await db.collection('users').where('uid', 'in', userIds).get();
    
    const userRoles: { [key: string]: 'admin' | 'user' } = {};
    userDocs.forEach(doc => {
      userRoles[doc.id] = doc.data().role || 'user';
    });
    
    // 5. Combine Auth data with Firestore role data
    const combinedUsers = authUsers.map(user => ({
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || '',
      photoURL: user.photoURL || null,
      role: userRoles[user.uid] || 'user',
      createdAt: user.metadata.creationTime,
      providerId: user.providerData.length > 0 ? user.providerData[0].providerId : 'password',
    }));

    return NextResponse.json({ users: combinedUsers });

  } catch (error: any) {
    console.error('Error fetching users:', error);

    if (error.code === 'auth/session-cookie-expired' || error.code === 'auth/invalid-session-cookie') {
        return NextResponse.json({ error: 'Unauthorized: Invalid or expired session' }, { status: 401 });
    }
    
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
