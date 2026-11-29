import { lazy, Suspense } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Work from "./pages/Work.jsx";

// Case-study bodies (including the 47KB caseDetail data file) and the other
// secondary pages load only when their route is opened.
const CaseStudy = lazy(() => import("./pages/CaseStudy.jsx"));
const Experiments = lazy(() => import("./pages/Experiments.jsx"));
const Article = lazy(() => import("./pages/Article.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Resume = lazy(() => import("./pages/Resume.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function App() {
  return (
    <LanguageProvider>
      {/* Hash routing keeps every deep link on GitHub Pages at HTTP 200.
          Static /resume/ is a crawler-friendly summary of the same content. */}
      <HashRouter>
        <Suspense fallback={null}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/work/:slug" element={<CaseStudy />} />
              <Route path="/experiments" element={<Experiments />} />
              <Route path="/experiments/:slug" element={<Article />} />
              <Route path="/about" element={<About />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </LanguageProvider>
  );
}

export default App;
