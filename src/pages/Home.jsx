import { Link } from 'react-router-dom';
import '../App.css'; // Or keep using App.css if you prefer
import Typewriter from '../Typewriter';
import { Mail, Linkedin, Github } from "lucide-react";


function Home(){
    return (
        <>
        <header>
        <div id = "banner">
        <h1> Hello  World, I'm Musheer!
        <Typewriter /></h1>
        </div>
        </header>

        <main>
        <section id = "about-me">
            <h2>About Me</h2>
            <div className="about-content">
            <img src= "pfp (2).jpeg" alt = "Musheer" className= "about-photo" />
            <div className = "about-paragraph">
            <p>
           I’m a third-year Software Engineering student at Toronto Metropolitan University (formerly Ryerson University) with a strong interest in data analytics, programming design, data security, and 
           artificial intelligence. I’m passionate about applying engineering principles to solve real-world problems through innovative and efficient software solutions. Currently seeking co-op or internship 
           opportunities where I can contribute my technical skills, gain industry experience, and continue growing as a developer in a collaborative and forward-thinking environment. Learn more about me below!


            </p>
            </div>
            </div>

        <div className="skills-row">
  <div className="skill-box html">
    <span>HTML</span>
    <div className="progress-bar">
      <div className="progress-fill html-fill" style={{ width: '100%' }}></div>
    </div>
  </div>

  <div className="skill-box c">
    <span>C</span>
    <div className="progress-bar">
      <div className="progress-fill c-fill" style={{ width: '100%' }}></div>
    </div>
  </div>

  <div className="skill-box javascript">
    <span>JavaScript</span>
    <div className="progress-bar">
      <div className="progress-fill javascript-fill" style={{ width: '100%' }}></div>
    </div>
  </div>

  <div className="skill-box java">
    <span>Java</span>
    <div className="progress-bar">
      <div className="progress-fill java-fill" style={{ width: '100%' }}></div>
    </div>
  </div>

  <div className="skill-box python">
    <span>Python</span>
    <div className="progress-bar">
      <div className="progress-fill python-fill" style={{ width: '100%' }}></div>
    </div>
  </div>
</div>
</section>

<section className="learn-more">
          <h2>Learn More About Me!</h2>
          <div className="cards">
            <Link to="/projects" className="card projects">Projects</Link>
            <Link to="/course-reviews" className="card course-reviews">Course Reviews</Link>
            <Link to="/travel" className="card travel">Travel</Link>
            <Link to="/resume" className="card resume">Resume</Link>
          </div>
        </section>      
        </main>

<section id="contact" className="p-6 bg-gray-100 mt-12">
  <h2> Contact Me </h2>
 <div className="flex flex-row items-center justify-center gap-x-10">
  {/* Email */}
  <div className="flex items-center gap-2">
    <Mail className="w-5 h-5 text-gray-700" />
    <a href="mailto:musheersid098@gmail.com" className="hover:underline">
      musheersid098@gmail.com
    </a>
  </div>

  {/* LinkedIn */}
  <div className="flex items-center gap-2">
    <Linkedin className="w-5 h-5 text-gray-700" />
    <a
      href="https://www.linkedin.com/in/musheer-siddiqui"
      className="hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      LinkedIn
    </a>
  </div>

  {/* GitHub */}
  <div className="flex items-center gap-2">
    <Github className="w-5 h-5 text-gray-700" />
    <a
      href="https://github.com/musheersid098"
      className="hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>
  </div>
</div>


</section>
    </>
    );
}

export default Home;

