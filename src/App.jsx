import { useState } from 'react'
import Navbar from './components/navbar'
import Banner from './components/banner'
import GameCards from './components/snes-game-cards'
import { snesGames } from './components/array-snes'
import { megaDriveGames } from './components/array-megadrive'
import { masterSystemGames } from './components/array-mastersystem'
import { gbcGames } from './components/array-gbc'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeConsole, setActiveConsole] = useState('all')

  const consoleData = {
    all: {
      games: [
        ...snesGames.map(g => ({ ...g, platform: 'snes', core: 'snes9x' })),
        ...megaDriveGames.map(g => ({ ...g, platform: 'megaDrive', core: 'genesis_plus_gx' })),
        ...masterSystemGames.map(g => ({ ...g, platform: 'master', core: 'smsplus' })),
        ...gbcGames.map(g => ({ ...g, platform: 'gbc', core: 'gambatte' }))
      ],
      platform: 'all',
      core: 'auto',
      title: 'TODOS OS JOGOS'
    },
    snes: {
      games: snesGames,
      platform: 'snes',
      core: 'snes9x',
      title: 'SUPER NINTENDO'
    },
    megadrive: {
      games: megaDriveGames,
      platform: 'megaDrive',
      core: 'genesis_plus_gx',
      title: 'SEGA MEGA DRIVE'
    },
    mastersystem: {
      games: masterSystemGames,
      platform: 'master',
      core: 'smsplus',
      title: 'MASTER SYSTEM'
    },
    gbc: {
      games: gbcGames,
      platform: 'gbc',
      core: 'gambatte',
      title: 'GAMEBOY COLOR'
    },
    neogeo: {
      games: [], // Pode ser adicionado futuramente
      platform: 'neogeo',
      core: 'fbneo',
      title: 'NEO GEO'
    }
  }

  const currentConsole = consoleData[activeConsole]

  const suggestions = searchTerm
    ? currentConsole.games
        .filter((game) =>
          `${game.title} ${game.description}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
        )
        .slice(0, 6)
    : []

  return (
    <div className="bg-[#050505] min-h-screen font-sans text-zinc-300 selection:bg-purple-500/30">
      <Navbar
        value={searchTerm}
        onChange={setSearchTerm}
        suggestions={suggestions}
        onSuggestionSelect={setSearchTerm}
        activeConsole={activeConsole}
        onSelectConsole={setActiveConsole}
      />
      <div className="pt-25 ml-64 bg-[url('/bg-grid.png')] bg-fixed">
        <Banner />
        <GameCards 
          searchTerm={searchTerm} 
          games={currentConsole.games}
          platform={currentConsole.platform}
          core={currentConsole.core}
          title={currentConsole.title}
        />
        <main className="min-h-[calc(100vh-5rem)]" />
      </div>
    </div>
  )
}

export default App
