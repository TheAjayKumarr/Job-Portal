import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Hero from "./Components/Hero.jsx";
import CoverPage from "./Components/cover.jsx";
import Appliedjobs from "./Components/Appliedjobs.jsx";
import Discover from "./Components/Discover.jsx";
import Profile from "./Components/Profile.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <CoverPage /> },
      { path: "/jobs", element: <Hero /> },
      { path: "/applications", element: <Appliedjobs /> },
      { path: "/discover", element: <Discover /> },
      { path: "/profile", element: <Profile /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
