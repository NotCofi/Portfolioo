import "./App.css";
import HeroSection from "./components/Title/HeroSection.jsx";
import ProjectCard from "./components/project/ProjectCard.jsx";
import NavBar from "./components/NavBar/NavBar.jsx";
import Projects from "./components/HorizontalScrollContainer/Projects.jsx";
import CrackedBackground from "./components/CrackedBackground/CrackedBackground.jsx";
import DescriptionSection from "./components/description/description.jsx"

function App() {

  return (
    <>
<CrackedBackground />

      <header className="site-header"></header>


    <nav className="NavigationBar">
          <NavBar />
      </nav>

      <main className="site-main">


       <HeroSection>
        <Projects>
              <ProjectCard />
          </ Projects>
       </HeroSection>

    <DescriptionSection />


      </main>

      <footer className="site-footer" />
    </>
  );
}

export default App;
