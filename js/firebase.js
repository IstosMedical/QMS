/* ============================================================
   ISTOS MEDICAL PRIVATE LIMITED
   QUALITY MANAGEMENT SYSTEM (QMS)

   FILE: js/firebase.js

   PURPOSE:
   Central Firebase configuration and service exports

   MODULES SUPPORTED:
   - QMS Dashboard
   - Service Visit Management
   - Equipment History
   - AMC Master
   - Customer Master
   - Task Management
   - Photo Uploads
============================================================ */

"use strict";


/* ============================================================
   1. FIREBASE APP
============================================================ */

import {
    initializeApp,
    getApps,
    getApp
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";


/* ============================================================
   2. CLOUD FIRESTORE
============================================================ */

import {
    getFirestore,

    // Collection and document references
    collection,
    doc,

    // Create and update
    addDoc,
    setDoc,
    updateDoc,

    // Delete
    deleteDoc,

    // Read
    getDoc,
    getDocs,

    // Queries
    query,
    where,
    orderBy,
    limit,

    // Real-time listeners
    onSnapshot,

    // Field values
    serverTimestamp,
    increment,
    arrayUnion,
    arrayRemove,

    // Batch operations
    writeBatch

} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";


/* ============================================================
   3. FIREBASE AUTHENTICATION
============================================================ */

import {
    getAuth,

    // Authentication state
    onAuthStateChanged,

    // Login and logout
    signInWithEmailAndPassword,
    signOut,

    // Password management
    sendPasswordResetEmail,

    // Authentication persistence
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence

} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";


/* ============================================================
   4. FIREBASE STORAGE
============================================================ */

import {
    getStorage,
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject

} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";


/* ============================================================
   5. FIREBASE PROJECT CONFIGURATION
============================================================ */

const firebaseConfig = {

    apiKey: "AIzaSyAGuxdjp21tEUq_itkSlEpe-LqM0s28fVk",

    authDomain: "istos-qms.firebaseapp.com",

    projectId: "istos-qms",

    storageBucket: "istos-qms.firebasestorage.app",

    messagingSenderId: "777790389934",

    appId: "1:777790389934:web:1acd36f952445a1625373f"

};


/* ============================================================
   6. INITIALIZE FIREBASE APPLICATION
============================================================ */

/*
   Prevent duplicate Firebase initialization.

   If an application already exists, reuse it.
   Otherwise, initialize the application.
*/

const app = getApps().length > 0
    ? getApp()
    : initializeApp(firebaseConfig);


/* ============================================================
   7. INITIALIZE FIREBASE SERVICES
============================================================ */

// Firestore Database
const db = getFirestore(app);

// Authentication
const auth = getAuth(app);

// Cloud Storage
const storage = getStorage(app);


/* ============================================================
   8. FIRESTORE COLLECTION REFERENCES
============================================================ */

/*
   Central collection references for QMS.

   These references do not create collections or
   perform database operations by themselves.
*/

const qmsCollections = {

    customers: collection(db, "hospitals"),

    instruments: collection(db, "instruments"),

    serviceVisits: collection(db, "serviceVisits"),

    amcContracts: collection(db, "amcContracts"),

    users: collection(db, "users"),

    employeeTasks: collection(db, "employeeTasks"),

    activities: collection(db, "activities")

};


/* ============================================================
   9. UNIFIED EXPORTS
============================================================ */

export {

    /* Firebase Application */

    app,

    /* Core Services */

    db,
    auth,
    storage,

    /* Collection References */

    qmsCollections,

    /* Firestore References */

    collection,
    doc,

    /* Firestore Create / Update */

    addDoc,
    setDoc,
    updateDoc,

    /* Firestore Delete */

    deleteDoc,

    /* Firestore Read */

    getDoc,
    getDocs,

    /* Firestore Queries */

    query,
    where,
    orderBy,
    limit,

    /* Firestore Real-time */

    onSnapshot,

    /* Firestore Field Values */

    serverTimestamp,
    increment,
    arrayUnion,
    arrayRemove,

    /* Firestore Batch Operations */

    writeBatch,

    /* Authentication */

    onAuthStateChanged,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    signOut,

    /* Authentication Persistence */

    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence,

    /* Firebase Storage */

    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject

};


/* ============================================================
   END OF FIREBASE CONFIGURATION
============================================================ */
