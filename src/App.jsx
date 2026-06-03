import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

//components
import Header from './components/header';
import Footer from './components/footer';

//telas
import Home from './pages/Home.jsx';
import Cardapio from './pages/Cardapio.jsx';
import Contato from './pages/Contato.jsx';

// Context
import { FavoritosProvider } from './contexts/FavoritosContext.jsx'

function App() {


  return (
    <Router>
      <FavoritosProvider>
        <div id='main'>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cardapio" element={<Cardapio />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </div>
        <Footer />
      </FavoritosProvider>
    </Router>
  )
}

export default App;