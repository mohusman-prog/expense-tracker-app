// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// https://firebase.google.com/docs/web/setup#available-libraries
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBT3Bhh2pWosgt_X2HUk0vSG5G8hKJYNI0",
  authDomain: "expense-tracker-b67b9.firebaseapp.com",
  projectId: "expense-tracker-b67b9",
  storageBucket: "expense-tracker-b67b9.firebasestorage.app",
  messagingSenderId: "823155494594",
  appId: "1:823155494594:web:42ba3ddc70ca639689755b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth
export const auth = initializeAuth(app, {
persistence: getReactNativePersistence(AsyncStorage) ,
});
// db
export const firestore = getFirestore(app) ;