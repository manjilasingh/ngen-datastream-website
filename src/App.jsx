import './App.css';
import Header from './components/layout/Header'; 
import Hero from './components/home/Hero';
function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <Hero />
    </div>
  )
}

export default App
