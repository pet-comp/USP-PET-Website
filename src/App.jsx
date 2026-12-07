import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import './App.css'

// Páginas importadas
import Home from './pages/Home/home'
import SobreNos from './pages/SobreNos/SobreNos'
import Projetos from './pages/Projetos/Projetos'
import Login from './pages/Login/Login';
import Admin from './pages/Admin/Admin';

function App() {

  return (
    <div className='App'>

      <Router> {/* BrowserRouter observa a URL atual e permite trocar de página sem recarregar todo o site, mantendo o comportamento de SPA */}

        <ScrollToTop /> {/* Quando trocamos de página, esse componente garante que o conteudo seja exibido a partir do seu topo */}

        <Routes>
          {/* Route: representa uma rota específica e determina qual componente será carregado de acordo com o path atual */}
          <Route path='/' element={<Home />}/>
          <Route path='/sobrenos' element={<SobreNos />}/>
          <Route path='/projetos' element={<Projetos />}/>
          <Route path='/login' element={<Login />}/>
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Router>
      
    </div>
  )
}

export default App
