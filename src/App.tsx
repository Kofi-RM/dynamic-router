import React from 'react';
import { Routes, Route} from 'react-router-dom';
import BlogPost from './BlogPost';
import LoginPage from './LoginPage';
const AdminPage = () => <h2>Admin Dashboard</h2>
const NotFoundPage = () => <h2>404 - Page Not Found</h2>;

function App() {


  return (
    <>
    <nav></nav>
    <Routes>
    <Route path="/" element= {<BlogPost/>}></Route>
    <Route path="/blog" element={<BlogPost/>}></Route>
    <Route path="/blog/:slug"></Route>
    <Route path="/login" element={<LoginPage/>}></Route>
    <Route path="/admin" element={<AdminPage/>}></Route>
    <Route path="*" element={<NotFoundPage />} />
    </Routes>
      </>
  )
}

export default App
