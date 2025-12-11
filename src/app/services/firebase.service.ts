import { Injectable } from '@angular/core';
import { Firestore, collectionData, collection, addDoc, updateDoc, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable, Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  constructor(private firestore: Firestore) {}

  onCollectionSnapshot<T>(collectionName: string, callback: (items: T[]) => void): Subscription {
    const coll = collection(this.firestore, collectionName);
    const obs$: Observable<T[]> = collectionData(coll, { idField: 'id' }) as Observable<T[]>;
    const sub = obs$.subscribe(callback);
    return sub;
  }

  async add(collectionName: string, data: any) {
    const coll = collection(this.firestore, collectionName);
    await addDoc(coll, data);
  }

  async update(collectionName: string, id: string, data: any) {
    const docRef = doc(this.firestore, collectionName + '/' + id);
    await updateDoc(docRef, data);
  }

  async remove(collectionName: string, id: string) {
    const docRef = doc(this.firestore, collectionName + '/' + id);
    await deleteDoc(docRef);
  }
}
