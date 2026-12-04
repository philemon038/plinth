// Firebase Cloud Messaging service worker for the Plinth web app.
// Shows announcements when the app is closed or in the background.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDxlMTwTF0gNfYKL_vv1Q1OIpxTttKPCYQ",
  projectId: "plinth-f2429",
  messagingSenderId: "36605288767",
  appId: "1:36605288767:web:2b386c03afa492cd09b38a",
});

firebase.messaging();
