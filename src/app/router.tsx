import { createBrowserRouter, Navigate } from 'react-router-dom';
import RankingPage from '../features/ranking/RankingPage';
import WellPage from '../features/well/WellPage';
import TrackingPage from '../features/tracking/TrackingPage';
import ResultsPage from '../features/results/ResultsPage';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/ranking" replace /> },
  { path: '/ranking', element: <RankingPage /> },
  { path: '/pocos', element: <Navigate to="/pocos/POCO-B-036" replace /> },
  { path: '/pocos/:id', element: <WellPage /> },
  { path: '/acompanhamento', element: <TrackingPage /> },
  { path: '/resultados', element: <ResultsPage /> },
  { path: '*', element: <Navigate to="/ranking" replace /> },
]);
