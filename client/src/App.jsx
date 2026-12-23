import StaggeredMenu from './components/StaggeredMenu';
import { Footer } from './components/Footer';
import CurvedLoop from './components/CurvedLoop';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { PROFILE } from './data/profile';
import markLogo from './assets/mark.svg';
import './App.css';

const MENU_ITEMS = [
  { label: 'Home', ariaLabel: 'Go to top', link: '#top' },
  { label: 'Projects', ariaLabel: 'View projects', link: '#projects' },
  { label: 'Skills', ariaLabel: 'View skills', link: '#skills' },
  { label: 'Experience', ariaLabel: 'View experience', link: '#experience' },
  { label: 'Achievements', ariaLabel: 'View achievements', link: '#achievements' },
  { label: 'Contact', ariaLabel: 'Go to contact section', link: '#contact' },
];

const SOCIAL_ITEMS = [
  { label: 'GitHub', link: PROFILE.contact.github },
  { label: 'LinkedIn', link: PROFILE.contact.linkedin },
  { label: 'Email', link: `mailto:${PROFILE.contact.email}` },
];

function App() {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <StaggeredMenu
        position="right"
        isFixed
        items={MENU_ITEMS}
        socialItems={SOCIAL_ITEMS}
        displaySocials
        displayItemNumbering={false}
        menuButtonColor="#E4E2E4"
        openMenuButtonColor="#E4E2E4"
        changeMenuColorOnOpen={false}
        colors={['#162238', '#BBC6E3']}
        logoUrl={markLogo}
        accentColor="#BBC6E3"
      />

      <main id="main-content" className="portfolio-main">
        <Hero />
        <div className="loop-band">
          <CurvedLoop
            marqueeText="Python · React · LangGraph · MCP · RAG · FastAPI · Scikit-learn · PostgreSQL"
            shape="wave"
            curveAmount={96}
            speed={1.2}
            fontSize={44}
            fontWeight={600}
            letterSpacing={1}
            separator="/"
            color="#E4E2E4"
            separatorColor="#BBC6E3"
            edgeFade={0.18}
            scrollBoost={0.35}
            pauseOnHover
            className="portfolio-loop-text"
          />
        </div>
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
