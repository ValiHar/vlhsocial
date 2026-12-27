import Layout from './components/layout/Layout';
import AboutSection from './components/AboutSection';
import WorkSection from './components/WorkSection';
import ContactSection from './components/ContactSection';
import ProjectPage from './components/ProjectPage';
import LinksPage from './components/LinksPage';
import CvPage from './components/CvPage';
import projects from './projects.json';
import { currentPath as path, siteUrl } from './site';

const project = projects.find(item => path === '/projects/' + item.slug);

// Vite serves the root template for nested URLs in development.
if (path) {
  const title = project?.title ?? (path === '/links' ? 'Links' : path === '/cv' ? 'CV' : 'Page not found');
  document.title = `${title} — Valentin Hartig`;
}

export default function App() {
  if (project) {
    return <Layout page="work"><ProjectPage project={project} /></Layout>;
  }
  if (path === '/links') {
    return <Layout page="links"><LinksPage /></Layout>;
  }
  if (path === '/cv') {
    return <Layout page="cv"><CvPage /></Layout>;
  }
  if (path) {
    return (
      <Layout page="missing">
        <div className="page-shell">
          <h1>Page not found</h1>
          <a className="text-link" href={siteUrl('/')}>Return home</a>
        </div>
      </Layout>
    );
  }
  return (
    <Layout>
      <AboutSection />
      <WorkSection />
      <ContactSection />
    </Layout>
  );
}
