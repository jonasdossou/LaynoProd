
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Billeterie from './pages/Billeterie';
import { Header } from "./components/Header.jsx"
import { Footer } from "./components/Footer.jsx"
import PersoEvent from './pages/PersoEvent.jsx';
import ArtisteEvent from './pages/ArtisteEvent.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
// import PaymentSuccess from './pages/PaymentSuccess.jsx';
import { JoiningSection } from './components/JoiningSection.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="pt-25"> {/* Padding pour compenser le header fixe */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/billeterie" element={<Billeterie />} />
            <Route path="/persoEvent" element={<PersoEvent />} />
            <Route path="/artisteEvent" element={<ArtisteEvent />} />
            <Route path="/JoinContact" element={<JoiningSection />} />
            <Route path="/admin" element={<AdminDashboard />} />
            {/* <Route path="/payment-success" element={<PaymentSuccess />} /> */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;