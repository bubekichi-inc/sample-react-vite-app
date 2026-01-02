import { BrowserRouter, Routes, Route } from 'react-router'
import { PostIndexPage } from './pages/PostIndexPage'
import { PostDetailPage } from './pages/PostDetailPage'
import { BaseLayout } from './layouts/BaseLayout'
import { Contact } from './pages/Contact'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route path="/" element={<PostIndexPage />} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
