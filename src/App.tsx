import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { ProjectDetails } from './pages/ProjectDetails';

export function App() {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <div className="min-h-screen bg-slate-50 dark:bg-[#0b1020] text-slate-800 dark:text-slate-200 flex flex-col font-sans selection:bg-indigo-600 selection:text-white relative overflow-x-hidden">
                    <div className="relative z-10 flex flex-col flex-grow">
                        <LoadingScreen />
                        <Navbar />
                        <main className="flex-grow">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/projects" element={<Projects />} />
                                <Route path="/projects/:slug" element={<ProjectDetails />} />
                                <Route path="*" element={<Home />} />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </div>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
