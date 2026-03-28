import Navbar from './components/navbar'
import SideBar from './components/side-bar'
import Banner from './components/banner'
import SnesGameCards from './components/snes-game-cards'
function App() {
 

  return (
    <>
      <Navbar />
      <SideBar />
      <div className="ml-64 pt-20">
        <Banner />
        <SnesGameCards />
        <main className="min-h-[calc(100vh-5rem)]" />
      </div>
    </>
  )
} 

export default App
