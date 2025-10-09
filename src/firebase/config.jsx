import firebase from "firebase/app";
import "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBMtlgXwL1RUX4JaGsu_oatEfHPccRgGrU",
  authDomain: "cooking-minh-sang.firebaseapp.com",
  projectId: "cooking-minh-sang",
  storageBucket: "cooking-minh-sang.firebasestorage.app",
  // storageBucket: "cooking-minh-sang.appspot.com",

  messagingSenderId: "486440798129",
  appId: "1:486440798129:web:4c9158cb3fee4ffd4d1f90"
};

// init firebase
firebase.initializeApp(firebaseConfig)

// init services
const projectFirestore = firebase.firestore()

export {projectFirestore}