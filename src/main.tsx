import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createHashRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./components/Layout";
import { LanguageProvider } from "./i18n/LanguageContext";
import "./index.css";
import { pinkedDrop } from "./lib/pinking";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { Imprint, Privacy } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { Services } from "./pages/Services";

// Start and end shape of the page-change wipe (see index.css).
document.documentElement.style.setProperty("--unroll-from", pinkedDrop(0, 40));
document.documentElement.style.setProperty("--unroll-to", pinkedDrop(1, 40));

// Hash routing keeps deep links working on static hosts such as GitHub Pages.
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/ueber-uns", element: <Home /> },
      { path: "/leistungen", element: <Services /> },
      { path: "/kontakt", element: <Contact /> },
      { path: "/impressum", element: <Imprint /> },
      { path: "/datenschutz", element: <Privacy /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  </StrictMode>,
);
