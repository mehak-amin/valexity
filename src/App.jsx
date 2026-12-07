import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SeoManager from "./components/SeoManager";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <SeoManager />
      {/* <Navbar /> */}
      <Outlet />
      {/* <Footer /> */}
    </>
  );
}

export default App;
