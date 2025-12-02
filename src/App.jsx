import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "tailwindcss";
import Header from "./Components/header";
import Footer from "./Components/Footer";
import Sidebar from "./Components/sidebar";
import { Outlet } from "react-router-dom";
import BackgroundCurve from "./Components/backgroundCurve";

function App() {
  return (
    <div className=" text-shadow-none">
      <Header />
      <BackgroundCurve />
      <div
        style={{
          marginLeft: "150px",
          width: "calc(100% - 250px)",
          overflowX: "hidden",
        }}
      >
        <Sidebar />
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default App;
