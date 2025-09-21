import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";
const firebaseConfig = {
    apiKey: "AIzaSyBZdagW0cpKBx_byTVJlK9OWvjvCF-KUhI",
    authDomain: "netflix-clone-bd856.firebaseapp.com",
    projectId: "netflix-clone-bd856",
    storageBucket: "netflix-clone-bd856.firebasestorage.app",
    messagingSenderId: "722557458351",
    appId: "1:722557458351:web:e573a15bc64e465dce415a"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}
const login = async (email, password) => {
    try {
        signInWithEmailAndPassword
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(""));

    }
}
const logout = () => {
    signOut(auth);
}
export { auth, db, login, signup, logout };