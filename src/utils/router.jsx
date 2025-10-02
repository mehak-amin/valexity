import { createBrowserRouter } from "react-router-dom";
import App from "../App"; // 👈 use App as the layout
import Home from "../pages/Home";
import WhyMashar from "../pages/WhyMashar";
import ExplorePrograms from "../pages/ExploreProgs";
import OurSignature from "../pages/OurSignature";
import LetsTalk from "../pages/LetsTalk";
import LeadershipHub from "../pages/LeadershipHub";
import NewsletterPopup from "../pages/NewsletterPopup";
import CollapseExpandCard from "../pages/test";

const browserRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "popup", element: <NewsletterPopup /> },
      { path: "whyMashar", element: <WhyMashar /> },
      { path: "explorePrograms", element: <ExplorePrograms /> },
      { path: "test", element: <CollapseExpandCard /> },
      { path: "ourSignature", element: <OurSignature /> },
      { path: "leadership-hub", element: <LeadershipHub /> },
      { path: "lets-talk", element: <LetsTalk /> },
    ],
  },
]);

export default browserRoutes;
