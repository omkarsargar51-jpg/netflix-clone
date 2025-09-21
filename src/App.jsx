// App.jsx

import React, { useEffect, useState } from 'react'; // MODIFIED: Add useState
import { Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Player from './pages/Player/Player';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase'; // Assuming Firebase.js is in the same directory
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [user, setUser] = useState(null); // ADDED: New state to hold the user object
  const [loading, setLoading] = useState(true); // ADDED: New loading state

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false); // ADDED: Authentication check is complete
    });
    // Cleanup the subscription on unmount
    return () => unsubscribe();
  }, []);

  // ADDED: Show a loading screen while we wait for auth state
  if (loading) {
    return <div>Loading...</div>; 
  }

  return (
    <div className='app'>
      <ToastContainer theme='dark' />
<Routes>
  {/*
    This new routing structure fixes the "No routes matched" error.
    - The '/login' route is explicitly defined and always available.
    - The other routes check the user's login status to render the correct component.
  */}
  <Route path='/login' element={<Login />} />
  <Route path='/player/:id' element={user ? <Player /> : <Login />} />
  <Route path='/' element={user ? <Home user={user} /> : <Login />} />
</Routes>
       
      
    </div>
  );
};

export default App;
