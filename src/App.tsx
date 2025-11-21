import { useEffect } from 'react';
import Scene from './components/Canvas/Scene';
import Layout from './components/UI/Layout';
import ScrollWrapper from './components/UI/ScrollWrapper';
import Hero from './components/Sections/Hero';
import Skills from './components/Sections/Skills';
import Experience from './components/Sections/Experience';
import Terminal from './components/Features/Terminal';
import Dashboard from './components/Features/Dashboard';

function App() {
  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  return (
    <ScrollWrapper>
      <Scene />
      <Layout>
        <Hero />
        <Terminal />
        <Skills />
        <Experience />
        <Dashboard />
      </Layout>
    </ScrollWrapper>
  );
}

export default App;
