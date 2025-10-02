// routes.js
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home";
import NewsletterPopup from "../pages/NewsletterPopup";
import WhyMashar from "../pages/WhyMashar";
import CollapseExpandCard from "../pages/test";
import ExplorePrograms from "../pages/ExploreProgs";
import OurSignature from "../pages/OurSignature";
import LeadershipHub from "../pages/leadershipHub";
import LetsTalk from "../pages/LetsTalk";

const browserRoutes = createBrowserRouter([
  {
    path: "/",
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
