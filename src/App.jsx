import { useState } from "react";
import "./App.css";
import { LodingScreen } from "./components/LodingScreen";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Home } from "./components/section/Home";
import { About} from "./components/section/About";
import {Project} from "./components/section/Project";
import { Contact } from "./components/section/Contact";




import "./index.css";

function App() {
    const[isLoaded, setisLoaded] = useState(false);
    const[menuOpen, setMenuOpen] = useState(false);
  
 
  return(
    <> 
      {!isLoaded && <LodingScreen onComplete={() => setisLoaded(true)} />}{""}
        <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"} bg-black text-gray-100`}>
          
          <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <Home />
          <About />
          <Project />
          <Contact />


        </div>
    </>
    );
  }
     

export default App
