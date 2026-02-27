// import { RevelOnScroll } from "../RevelOnScroll";

export const Home = () => {
  return (
    <section id="home"
     className="min-h-screen flex justify-center items-center relative">

        {/* <RevelOnScroll> */}

        <div className="text-center z-10 px-4">
            <h1 className="text-8xl md;text-7xl font-bold mb-6 bg-gradient-to-r from-blue-900 to-cyan-400 bg-clip-text text-transparent leading-right">
                Hi, I'm Aryan Raj
            </h1>
            <p className="text-gray-300 text-3xl font-bold mb-8 max-w-lg mx-auto ">
                I'm a passionate MERN stack developer with a strong foundation in building dynamic and responsive web applications. I specialize in using MongoDB, Express.js, React, and Node.js to create seamless user experiences and robust backend solutions. My focus is on writing clean, efficient code and continuously learning new technologies to deliver high-quality projects.
                </p>
                <div className="flex justify-center space-x-4">
                    <a href="#projects" className="bg-blue-700 text-2xl text-white py-3 px-6 rounded-3xl font-extrabold transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)] hover:bg-black text-white border-blue-500 border-2">View Project</a>

                    <a href="#contect" className="border-3 text-2xl font-extrabold border-blue-500/50 text-blue-500 py-3 px-6 rounded-3xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-blue-700 text-white">Contect Me</a>

                </div>

        </div>
        {/* </RevelOnScroll> */}
    </section>
);

};