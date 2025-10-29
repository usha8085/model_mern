import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Search from './pages/Search';
import Display from './pages/Display';
import Home from './pages/Home';
import Layout from './pages/Layout';
import Update from './pages/Update';
import Insert from './pages/Insert';

function App() {
  return (
    <BrowserRouter>
      <Routes>
  
        <Route path="/" element={<Layout />}>
         
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="update" element={<Update />} />
          <Route path="insert" element={<Insert />} />
          <Route path="search" element={<Search />} />
          <Route path="display" element={<Display />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;


