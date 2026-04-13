import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layout.jsx';
import Home from './home/Home.jsx';
import Users from './users/Users.jsx';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}