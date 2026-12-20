import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Layout } from './components/layout/Layout';
import { AppProvider } from './context/AppContext';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { ColoringStudioPage } from './pages/ColoringStudioPage';
import { CreativeStudioPage } from './pages/CreativeStudioPage';
import { DrawingPlayerPage } from './pages/DrawingPlayerPage';
import { FreeDrawingPage } from './pages/FreeDrawingPage';
import { HomePage } from './pages/HomePage';
import { LearningLevelsPage } from './pages/LearningLevelsPage';
import { LessonDetailsPage } from './pages/LessonDetailsPage';
import { MyArtworkPage } from './pages/MyArtworkPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ParentAreaPage } from './pages/ParentAreaPage';
import { TracingStudioPage } from './pages/TracingStudioPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/levels" element={<LearningLevelsPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/categories/:categoryId" element={<CategoryDetailPage />} />
              <Route path="/lessons/:lessonId" element={<LessonDetailsPage />} />
              <Route path="/play/:lessonId" element={<DrawingPlayerPage />} />
              <Route path="/studio" element={<CreativeStudioPage />} />
              <Route path="/studio/free" element={<FreeDrawingPage />} />
              <Route path="/studio/tracing" element={<TracingStudioPage />} />
              <Route path="/studio/coloring" element={<ColoringStudioPage />} />
              <Route path="/artwork" element={<MyArtworkPage />} />
              <Route path="/parents" element={<ParentAreaPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </ErrorBoundary>
  );
}
