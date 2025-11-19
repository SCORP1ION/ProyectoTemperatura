// Import the functions you need from the SDKs you need
import firebase from 'firebase/compat/app';
//import '@react-native-firebase/database';
import 'firebase/compat/database';

const firebaseConfig = {
    apiKey: "AIzaSyD5IAKgNRH46CQrP_H49vDlbDMXQHni01Y",
    authDomain: "proyectoclima-7aeec.firebaseapp.com",
    databaseURL: "https://proyectoclima-7aeec-default-rtdb.firebaseio.com",
    projectId: "proyectoclima-7aeec",
    storageBucket: "proyectoclima-7aeec.appspot.com",
    messagingSenderId: "257031397238",
    appId: "1:257031397238:web:1fbf3402a1437280f9e457",
    measurementId: "G-V0X8P65MSZ"
  };
  
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;