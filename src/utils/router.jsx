import { createBrowserRouter } from "react-router-dom";
import App from "../App"; // 👈 use App as the layout

import ValexityHome from "../pages/ValexityHome";
import ValexityContact from "../pages/ValexityContact";

const browserRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <ValexityHome /> },
      { path: "contact", element: <ValexityContact /> },
      { path: "valexity-contact", element: <ValexityContact /> },

    ],
  },

]);

export default browserRoutes;
