import { createBrowserRouter } from 'react-router';
import DefaultLayout from './layouts/DefaultLayout';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';

const router = createBrowserRouter([
  { index: true, Component: Login },
  {
    path: '/',
    element: <DefaultLayout />,
    children: [
      { path: '/home', Component: Home },
      { path: 'about', Component: About },
      { path: 'dashboard', Component: Dashboard },
    ],
  },
]);

export default router;
