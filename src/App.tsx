import React from 'react';
import { Routes, Route} from 'react-router-dom';
import BlogPost from './BlogPost';
import LoginPage from './LoginPage';
import { AdminPage } from './AdminPage';
import Blogs from './Blogs';

const NotFoundPage = () => <h2>404 - Page Not Found</h2>;

function App() {


  return (
    <>
    <nav></nav>
    <Routes>
    <Route path="/" element= {<BlogPost/>}></Route>
    <Route path="/blog" element={<Blogs/>}></Route>
        <Route path="/blog/:slug" element={<BlogPost />} />
    <Route path="/login" element={<LoginPage/>}></Route>
    <Route path="/admin" element={<AdminPage/>}></Route>
    <Route path="*" element={<NotFoundPage />} />
    </Routes>
      </>
  )
}

export default App
