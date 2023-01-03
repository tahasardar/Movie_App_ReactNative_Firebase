import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/database';
const firebaseConfig = {
      apiKey: "AIzaSyB-UTO0_0KNipH7LpEKAeaAR6Xvg09X2ZI",
      authDomain: "movigram-3feb5.firebaseapp.com",
      databaseURL: "https://movigram-3feb5-default-rtdb.firebaseio.com",
      projectId: "movigram-3feb5",
      storageBucket: "movigram-3feb5.appspot.com",
      messagingSenderId: "341709008426",
      appId: "1:341709008426:web:5118c47e8aa13af0561d53"
};
if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
}
export { firebase };