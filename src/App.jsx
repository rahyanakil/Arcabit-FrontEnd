import ByingSection from "./components/common/ByingSection";
import Packages from "./components/common/Packages";
import SecurityManagementTool from "./components/common/SecurityManagementTool";
import Home from "./pages/Home/Home";
import Footer from "./components/common/Footer";
import Features from "./components/common/Features";
import HeroSection from "./components/common/HeroSection";


function App() {
  return (
    <div className="">
   <Home/>
    <HeroSection />
   <Features/>
   <Packages />
   <SecurityManagementTool/>
   <ByingSection />
   <Footer/>
   
    </div>
  );
}


export default App;


