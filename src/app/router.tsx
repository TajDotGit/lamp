import { createHashRouter } from 'react-router-dom';
import { AppShell } from './AppShell';
import NotFound from './NotFound';
import DashboardPage from '@/features/dashboard/DashboardPage';
import TestsPage from '@/features/tests/TestsPage';
import DrillsPage from '@/features/drills/DrillsPage';
import ReviewPage from '@/features/srs/ReviewPage';
import JournalPage from '@/features/journal/JournalPage';
import AnalyticsPage from '@/features/analytics/AnalyticsPage';
import GuidePage from '@/features/guide/GuidePage';
import FlashcardsPage from '@/features/flashcards/FlashcardsPage';
import GlossaryPage from '@/features/glossary/GlossaryPage';
import WritingPage from '@/features/writing/WritingPage';
import SettingsPage from '@/features/settings/SettingsPage';

export const routes = [
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <DashboardPage /> },
      { path: '/tests', element: <TestsPage /> },
      { path: '/drills', element: <DrillsPage /> },
      { path: '/review', element: <ReviewPage /> },
      { path: '/journal', element: <JournalPage /> },
      { path: '/analytics', element: <AnalyticsPage /> },
      { path: '/guide', element: <GuidePage /> },
      { path: '/flashcards', element: <FlashcardsPage /> },
      { path: '/glossary', element: <GlossaryPage /> },
      { path: '/writing', element: <WritingPage /> },
      { path: '/settings', element: <SettingsPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

// HashRouter-style URLs (#/drills) so GitHub Pages never 404s on deep links.
export const router = createHashRouter(routes);
