import { useEffect } from "react";
export const Navbar = ({menuOpen, setMenuOpen}) => {

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
    }, [menuOpen]);

    return  <nav className="fixed top-0 w-full z-40 bg-[rgba(10,10,10, 0.8)] backdrop-blur-lg border-b border-white/20 shadow-lg "> 
    <div className="max-w-7xl mx-auto px-8 ">
        <div className="flex justify-between items-center h-16">
            <a href="#home" className="text-4xl font-mono font-extrabold mb-1 text-gray-100 hover:text-blue-500 transition-colors duration-300">
                {""}
                Portfolio<span className="text-blue-500">.Aryan</span></a>

                <div className="w-7 h-5 relative cursor-pointer z-40 md:hidden"
                onClick={()=> setMenuOpen((prev)=> !prev)} >
                    &#9776;
                </div>

                <div className="hidden md:flex items-center space-x-8">
                    <a
                     href="#home"
                      className="text-gray-300 hover:text-blue-700 transition-colors text-2xl duration-300 font-bold  "
                      >
                       {""}
                       Home{""}
                       </a>
                    <a
                     href="#about"
                      className="text-gray-300 hover:text-blue-700 transition-colors duration-300 text-2xl font-bold"
                      >
                        {""}
                        About{""}
                        </a>
                    <a
                     href="#skills"
                      className="text-gray-300 hover:text-blue-700 transition-colors duration-300 text-2xl font-bold"
                      >
                        {""}
                        Skills{""}
                        </a>
                    <a
                     href="#projects"
                      className="text-gray-300 hover:text-blue-700 transition-colors duration-300 text-2xl font-bold"
                      >
                        {""}
                        Projects{""}
                        </a>
                    <a
                     href="#contact"
                      className="text-gray-300 hover:text-blue-700 transition-colors duration-300 text-2xl font-bold"
                      >{""}
                    Contact{""}
                    </a>

                </div>

        </div>
    </div>
         </nav>
};