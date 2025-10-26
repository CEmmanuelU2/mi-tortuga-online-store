
'use client';
    
import {
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  CollectionReference,
  DocumentReference,
  SetOptions,
  Firestore,
  writeBatch,
  WriteBatch,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Initiates a setDoc operation. It does not block and handles errors globally.
 */
export function setDocumentNonBlocking(firestore: Firestore, docRef: DocumentReference, data: any, options?: SetOptions) {
  const operation = options && 'merge' in options ? 'update' : 'create';
  setDoc(docRef, data, options || {})
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: operation,
          requestResourceData: data,
        })
      )
    });
}

/**
 * Initiates an addDoc operation. It does not block and handles errors globally.
 */
export function addDocumentNonBlocking(firestore: Firestore, colRef: CollectionReference, data: any) {
  addDoc(colRef, data)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: data,
        })
      )
    });
}

/**
 * Initiates an updateDoc operation. It does not block and handles errors globally.
 */
export function updateDocumentNonBlocking(firestore: Firestore, docRef: DocumentReference, data: any) {
  updateDoc(docRef, data)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: 'update',
          requestResourceData: data,
        })
      )
    });
}

/**
 * Initiates a deleteDoc operation. It does not block and handles errors globally.
 */
export function deleteDocumentNonBlocking(firestore: Firestore, docRef: DocumentReference) {
  deleteDoc(docRef)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete',
        })
      )
    });
}

/**
 * Initiates a batch write operation. It does not block and handles errors globally.
 */
export function commitBatchNonBlocking(firestore: Firestore, batch: WriteBatch) {
    batch.commit()
        .catch(error => {
            // Batch writes fail transactionally. We don't know which specific document failed,
            // but we can create a generic error for the batch operation itself.
            // This is useful for debugging security rules for batch writes.
            const permissionError = new FirestorePermissionError({
                path: `BATCH_OPERATION_ON_${firestore.app.options.projectId}`,
                operation: 'write'
            });
            
            console.error("Batch write failed, likely due to security rules:", permissionError.message);
            
            // Emit the detailed error for the development overlay to catch.
            errorEmitter.emit('permission-error', permissionError);
        });
}
