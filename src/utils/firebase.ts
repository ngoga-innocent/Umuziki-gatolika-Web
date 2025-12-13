// firebase.js
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyCLO3RKUG2pJc-KY8EXiMIx3o4b2pvzHQA",
  authDomain: "umuziki-gatorika.firebaseapp.com",
  databaseURL: "https://umuziki-gatorika-default-rtdb.firebaseio.com",
  projectId: "umuziki-gatorika",
  storageBucket: "umuziki-gatorika.firebasestorage.app",
  messagingSenderId: "379536603244",
  appId: "1:379536603244:web:a48ae2cdb2905eb4680049",
  measurementId: "G-LVKNT8QE8Y"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export { messaging, getToken, onMessage };
