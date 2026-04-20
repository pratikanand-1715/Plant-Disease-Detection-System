import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD3tYoLmj-zM3B2FsRuI3417jtSaLu_ghc",
  authDomain: "leafbot-8819d.firebaseapp.com",
  projectId: "leafbot-8819d",
  storageBucket: "leafbot-8819d.firebasestorage.app",
  messagingSenderId: "931472034945",
  appId: "1:931472034945:web:9f7683c037e61872849180"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the authentication module so the rest of your app can use it
export const auth = getAuth(app);