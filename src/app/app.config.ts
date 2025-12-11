import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "municipal-disaster", appId: "1:406695366070:web:6eec8c10f1920213ecc517", storageBucket: "municipal-disaster.firebasestorage.app", apiKey: "AIzaSyAejmk65kNJgnd-IlIp9Y_JBcncyAyBWd8", authDomain: "municipal-disaster.firebaseapp.com", messagingSenderId: "406695366070", measurementId: "G-DCYW463EX1" })), provideFirestore(() => getFirestore())
  ]
};
