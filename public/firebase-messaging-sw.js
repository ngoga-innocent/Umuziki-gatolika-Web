importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCLO3RKUG2pJc-KY8EXiMIx3o4b2pvzHQA",
  authDomain: "umuziki-gatorika.firebaseapp.com",
  projectId: "umuziki-gatorika",
  storageBucket: "umuziki-gatorika.appspot.com",
  messagingSenderId: "379536603244",
  appId: "1:379536603244:web:a48ae2cdb2905eb4680049",
});

const messaging = firebase.messaging();

// Receive when tab is closed or minimized
messaging.onBackgroundMessage((payload) => {
  console.log("BG Message:", payload);

  const title = payload.notification.title;
  const options = {
    body: payload.notification.body,
    icon: "/icon.png",
  };

  self.registration.showNotification(title, options);
});

// REQUIRED — ensures notifications work in all browsers
self.addEventListener("notificationclick", function(event) {
  event.notification.close();
  event.waitUntil(clients.openWindow("/"));
});
