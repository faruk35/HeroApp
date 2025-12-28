import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './components/home/Home.jsx';
import AllApps from './components/apps/AllApps.jsx';
import Installation from './components/installations/Installation.jsx';
import AppDetails from './components/appDetails/AppDetails.jsx';
import ErrorPage from './components/errorPage/ErrorPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    errorElement: <ErrorPage></ErrorPage>,
    hasErrorBoundary: <p>Loading... </p>,
    children : [
      {
        index : true,
        element: <Home></Home>,
        loader : () => fetch('/bigData.json')
      },
      {
        path: '/apps',
        element: <AllApps></AllApps>,
        loader : () => fetch('/bigData.json')
      },
      {
        path : '/apps/:id',
        element : <AppDetails></AppDetails>
      },
      {
        path : '/installation',
        element : <Installation></Installation>
      },
      {
        path : '*',
        element: <ErrorPage></ErrorPage>
      }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
