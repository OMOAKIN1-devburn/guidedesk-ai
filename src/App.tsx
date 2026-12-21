import Assistant from './pages/Assistant';
import HelpCentre from './pages/HelpCentre';
import Article from './pages/Article';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Placeholder from './pages/Placeholder';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="help" element={<HelpCentre />} />
      <Route path="help/:slug" element={<Article />} />
      <Route path="assistant" element={<Assistant />} />
      <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  );
}