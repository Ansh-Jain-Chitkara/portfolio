import Nav from './components/Nav';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import Skills from './components/Skills';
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
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
