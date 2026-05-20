import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { AuthProvider } from './AuthProvider.tsx'
import { BrowserRouter } from 'react-router-dom'
import BlogPost from './BlogPost.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

<BrowserRouter>
<AuthProvider>
    <BlogPost/>
</AuthProvider>
</BrowserRouter>
  </StrictMode>,
)
