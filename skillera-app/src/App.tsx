import { useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './lib/query-client';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './components/pages/LandingPage';
import { CourseCatalog } from './components/pages/CourseCatalog';
import { CourseDetail } from './components/pages/CourseDetail';
import { AuthPage } from './components/pages/AuthPage';
import { PricingPage } from './components/pages/PricingPage';

// Placeholder components for other pages
const AboutPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <h1 className="text-4xl">About Skillera</h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        We're on a mission to make quality education accessible to everyone, everywhere.
        Our platform connects learners with expert instructors through engaging, interactive courses.
      </p>
      <button 
        onClick={() => onNavigate('home')}
        className="text-primary hover:underline"
        type="button"
      >
        ← Back to Home
      </button>
    </div>
  </div>
);

const BlogPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <h1 className="text-4xl">Blog & News</h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        Stay updated with the latest in education technology, learning tips, and course announcements.
      </p>
      <button 
        onClick={() => onNavigate('home')}
        className="text-primary hover:underline"
        type="button"
      >
        ← Back to Home
      </button>
    </div>
  </div>
);

const ContactPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <h1 className="text-4xl">Contact Us</h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        Have questions? We're here to help! Reach out to our support team for assistance with courses, 
        technical issues, or general inquiries.
      </p>
      <button 
        onClick={() => onNavigate('home')}
        className="text-primary hover:underline"
        type="button"
      >
        ← Back to Home
      </button>
    </div>
  </div>
);

const CareersPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <h1 className="text-4xl">Careers</h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        Join our team of passionate educators and technologists. We're always looking for talented 
        individuals who share our vision of democratizing education.
      </p>
      <button 
        onClick={() => onNavigate('home')}
        className="text-primary hover:underline"
        type="button"
      >
        ← Back to Home
      </button>
    </div>
  </div>
);

const LegalPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <h1 className="text-4xl">Legal Information</h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        Find our terms of service, privacy policy, cookie policy, and refund policy here.
        We're committed to transparency and protecting your rights as a learner.
      </p>
      <button 
        onClick={() => onNavigate('home')}
        className="text-primary hover:underline"
        type="button"
      >
        ← Back to Home
      </button>
    </div>
  </div>
);

const LessonPlayerPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <h1 className="text-4xl">Lesson Player</h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        This is where students would watch video lessons, take notes, access resources, 
        and participate in discussions. The player includes interactive features for an engaging learning experience.
      </p>
      <button 
        onClick={() => onNavigate('home')}
        className="text-primary hover:underline"
        type="button"
      >
        ← Back to Home
      </button>
    </div>
  </div>
);

const NotFoundPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <h1 className="text-6xl">404</h1>
      <h2 className="text-2xl">Page Not Found</h2>
      <p className="text-xl text-muted-foreground max-w-2xl">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <button 
        onClick={() => onNavigate('home')}
        className="text-primary hover:underline"
        type="button"
      >
        ← Back to Home
      </button>
    </div>
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [courseId, setCourseId] = useState<string | undefined>();

  const handleNavigation = (page: string, id?: string) => {
    setCurrentPage(page);
    if (id) {
      setCourseId(id);
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={handleNavigation} />;
      case 'courses':
        return <CourseCatalog onNavigate={handleNavigation} />;
      case 'course-detail':
        return <CourseDetail courseId={courseId} onNavigate={handleNavigation} />;
      case 'auth':
        return <AuthPage onNavigate={handleNavigation} />;
      case 'pricing':
        return <PricingPage onNavigate={handleNavigation} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigation} />;
      case 'blog':
        return <BlogPage onNavigate={handleNavigation} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigation} />;
      case 'careers':
        return <CareersPage onNavigate={handleNavigation} />;
      case 'legal':
        return <LegalPage onNavigate={handleNavigation} />;
      case 'lesson-player':
        return <LessonPlayerPage onNavigate={handleNavigation} />;
      default:
        return <NotFoundPage onNavigate={handleNavigation} />;
    }
  };

  // Don't show header/footer on auth page for cleaner experience
  const showHeaderFooter = currentPage !== 'auth' && currentPage !== 'lesson-player';

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background">
        {showHeaderFooter && (
          <Header currentPage={currentPage} onNavigate={handleNavigation} />
        )}
        
        <main className={showHeaderFooter ? '' : 'min-h-screen'}>
          {renderCurrentPage()}
        </main>
        
        {showHeaderFooter && (
          <Footer onNavigate={handleNavigation} />
        )}
      </div>
      
      {/* React Query DevTools - only shows in development */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}