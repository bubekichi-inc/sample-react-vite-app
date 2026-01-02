import { BrowserRouter, Routes, Route } from 'react-router'
import { PostIndexPage } from './pages/PostIndexPage'
import { BaseLayout } from './layouts/BaseLayout'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route path="/" element={<PostIndexPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
