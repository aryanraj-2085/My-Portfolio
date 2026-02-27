// import { RevealOnScroll } from "../RevealOnScroll";

export const About =() =>{
    const frontendSkills = [
        
        "JavaScript"
        ,"HTML"
        ,"CSS"
        ,"Tailwind CSS"
        ,"Bootstrap"
        ,"React.js"
        ,"Redux"
        ,"Next.js"
        ,"TypeScript"

    
    ];

    const backendSkills = [
        "Node.js"
        ,"Express.js"
        ,"MongoDB"
        ,"AWS"
        ,"Git & GitHub"
        ,"Docker"
        ,"RESTful APIs"
        ,"GraphQL"
        

        


    
    ];
    return(
     <section 
    id="about" 
    className="min-h-screen flex item-center justify-center py-20">

        {/* <RevealOnScroll> */}

        <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-8xl font-bold mb-8 bg-gradient-to-r from-blue-900 to-cyan-400 bg-clip-text text-transparent text-center">
                {""}
                About Me 
                </h2>

                <div className="rounded-xl p-8 border-blue-600  border-4 hover:translte-y-1 transition-all" >

                    <p className="text-gray-300 font text-3xl mb-6">
                    I'm a passionate MERN stack developer with a strong foundation in building dynamic and responsive web applications. 
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all ">

                            <h3 className="text-5xl font-extrabold mb-5">Frontend</h3>

                            <div className="flex flex-wrap gap-2">
                                {frontendSkills.map((tech, key) => (
                                    <span
                                     key={key} 
                                    className="bg-blue-600/10 text-blue-500 px-4 py-2 rounded-full text-lg font-extrabold hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59, 130, 2248, 0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                         <div className="rounded-xl p-6 hover:-translate-y-1 transition-all ">

                            <h3 className="text-5xl font-extrabold mb-5">Backend</h3>

                            <div className="flex flex-wrap gap-2">
                                {backendSkills.map((tech, key) => (
                                    <span
                                     key={key} 
                                    className="bg-blue-600/10 text-blue-500 px-4 py-2 rounded-full text-lg font-extrabold hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59, 130, 2248, 0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="p-6 rounded-xl border-blue-600 border-4 hover:-translate-y-1 transition-all">
                    <h3 className="text-3xl font-bold mb-4">Education</h3>
                    <ul className="list-disc list-inside text-grey-300 space-y-3">
                        <li>
                            <strong>Bachelor of Computer Application (AI/ML)</strong> - Lamrin Tech Skill Univercity (2025-2028) <br />
                            <strong>2Years of experience in webdev
                                using strong problem solving using restful API
                                
                            </strong>
                        </li>
                        <li>
                            Relevent Courcework: Data Structures, Web-Devlopment, C++, Restfull-API, Database- SQL or Mongo-DB, Backend-ExpressJs or Flask
                        </li>
                        <li>
                            <strong>More Libraries or Frameworks</strong>
                            react, Typescript, TailwindCSS, HTML-5, Bootstrape
                        </li>
                    </ul>
                    </div>
                    
                    <div className="p-6 rounded-xl border-blue-600 border-4 hover:-translate-y-1 transition-all">
                    <h3 className="text-3xl font-bold mb-4">Work Expreience</h3>
                    <div className="space-y-4 text-grey-300">
                        <div>
                            <h4>No Work Experience</h4>
                            <p>Looking for a Internship or Apportunity.</p>
                        </div>

                    </div>
                    </div>

                </div>
        </div>
        {/* </RevealOnScroll> */}
    </section>
);
};




