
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
export function commitBatchNonBlocking(firestore: Firestore, batch: ReturnType<typeof writeBatch>) {
    batch.commit()
        .catch(error => {
            // Note: Batch writes don't provide document-specific error details in the catch block.
            // A generic permission error for batch operations might be the best we can do.
            console.error("Batch write failed:", error);
            // We can't create a specific FirestorePermissionError without knowing which operation failed.
            // A more generic error or logging is appropriate here.
             errorEmitter.emit(
                'permission-error',
                // This is a generic error as we don't know the exact path/operation
                new FirestorePermissionError({
                    path: `BATCH_OPERATION_ON_${firestore.app.options.projectId}`,
                    operation: 'write'
                })
            );
        });
}
