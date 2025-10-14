import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
// pages
import Home from "./pages/home/Home"
import Create from "./pages/create/Create"
import Recipe from "./pages/recipe/Recipe"
import Search from "./pages/search/Search"
// components
import Navbar from './components/Navbar'
// style
import './App.css'
import ThemeSelector from './components/ThemeSelector'

function App() {
  const {mode} = useTheme()
  return (
    <div className={`App ${mode}`}>
      <BrowserRouter>
        <Navbar />
        <ThemeSelector />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/search" element={<Search />} />
          <Route path="/recipe/:id" element={<Recipe />} />
          <Route path="/*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
