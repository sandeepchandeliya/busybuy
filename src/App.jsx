import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Home from './pages/Home';

import ErrorPage from './pages/Errorpage';
import SignIn from './pages/Signin';
import SignUp from './pages/Signup';
import Cart from './pages/Cart';
import Orders from './pages/Orders';


function App() {


  // Define app routes with nested structure and error fallback
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Navbar />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <Home /> },
        { path: '/myorder', element: <Orders /> },
        { path: '/cart', element: <Cart /> },
        { path: '/signin', element: <SignIn /> },
        { path: '/signup', element: <SignUp /> },
      ],
    },
  ]);

  return (
    <>
      
          <RouterProvider router={router} />
       
    </>
  );
}

export default App;
