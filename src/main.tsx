import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import './index.css';

import App from './App.tsx';
import HomePage from "./components/HomePage.tsx"
import Gallery from './components/Gallery.tsx';
import Reviews from './components/Reviews.tsx';
import Amenities from './components/Amenities.tsx';
import Pricing from './components/Pricing.tsx';
import AddReviewForm from "./components/AddReviewForm.tsx"

import ClientBillingProvider from './context/ClientBillingProvider.tsx';
import PaymentsProcessingPage from './components/PaymentsProcessingPage.tsx';
import Manage from './components/Manage.tsx';
import ClientBookersForm from './components/ClientBookersForm.tsx';
import SignUp from './admin/SignUp.tsx';
import AmenitiesAdditionForm from './admin/AmenitiesAdditionForm.tsx';
import PropertyOverviewPage from './admin/PropertyOverviewPage.tsx';
import ClientReviews from './admin/ClientReviews.tsx';


const router=createBrowserRouter([
  {
    path:"/",
    element:<App/>
  },
  {
    path:"/",
    element:<HomePage/>
  },
  {
    path:"/rooms",
    element:<Gallery/>
  },
  {
    path:"/reviews",
    element:<Reviews/>
  },
  {
    path:"/amenities",
    element:<Amenities/>
  },
  {
    path:"/bookNow",
    element:<Pricing/>
  },
  {
    path:"/reviewForm",
    element:<AddReviewForm/>
  },
  
  {
    path:"/paymentsProcessingPage",
    element:<PaymentsProcessingPage/>
  },
  {
    path:"/manageRental",
    element:<Manage/>
  },
  {
    path:"/clientBookingForm",
    element:<ClientBookersForm/>
  },
  {
    path:"/adminSignUp",
    element:<SignUp/>
  },
  {
    path:"/amenitiesForm",
    element:<AmenitiesAdditionForm/>
  },

  {
    path:"/property-overview",
    element:<PropertyOverviewPage/>
  },
  {
    path:"/client-reviews",
    element:<ClientReviews/>
  }

])




createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <ClientBillingProvider>
      <RouterProvider router={router}/>
   </ClientBillingProvider>
  </StrictMode>,
)
