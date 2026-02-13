import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
  measurementId: ""
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function setupDatabase() {
  try {
    // This creates Table 1
    await addDoc(collection(db, "Students"), { name: "Kristian", status: "Active" });
    // This creates Table 2
    await addDoc(collection(db, "Classes"), { className: "Computer Science", code: "CS101" });
    
    console.log("Success! Both tables created in the cloud.");
  } catch (e) {
    console.error("Error: ", e);
  }
}

setupDatabase();