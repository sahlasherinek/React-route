
import './App.css'
// import { Link } from "react-router";
import { BrowserRouter, Routes,Route,Link} from "react-router-dom";
import About from "./pages/About";
import Content from "./pages/content";
import Contact from "./pages/Contact";
import Home from  "./pages/Home";

function App() {
 

  return (
    <>
    <BrowserRouter>
      <nav>
        <ul>  
           {/* hyperlinks that are displaying */}
           <li> <Link to="/home">Home</Link></li>
          <li> <Link to="/about">About</Link></li>
          <li> <Link to="/content">Content</Link></li>
            <li> <Link to="/Contact">Contact</Link></li>

        </ul>
      </nav>
      <Routes>                                                   {/* routes that actually connect to component */}
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/content" element={<Content />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>    
</BrowserRouter>  
    </>
  )
}

export default App
