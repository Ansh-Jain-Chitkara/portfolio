import Nav from './components/Nav';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useProfile } from './hooks/useProjects';

export default function App() {
  const profile = useProfile();
  return (
    <>
      <Nav />
      <main>
        <Hero profile={profile.status === 'ready' ? profile.data : undefined} />
        <ProjectGrid />
        <Experience />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
