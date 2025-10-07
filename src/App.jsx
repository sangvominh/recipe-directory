import { BrowserRouter, Switch, Route } from 'react-router-dom'
// pages
import Home from "./pages/home/Home"
import Create from "./pages/create/Create"
import Recipe from "./pages/recipe/Recipe"
import Search from "./pages/search/Search"
// components
import Navbar from './components/Navbar'
// style
import './App.css'

function App() {
  return (
    <div className='App'>
      <BrowserRouter>
        <Navbar />
        <Switch>
          <Route exact path="/">
            <Home />
          </Route>
          <Route path="/create">
            <Create />
          </Route>
          <Route path="/search">
            <Search />
          </Route>
          <Route path="/recipe/:id">
            <Recipe />
          </Route>
          <Route path="/*">
            <Home />
          </Route>
        </Switch>
      </BrowserRouter>
    </div>
  )
}

export default App
