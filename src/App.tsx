import { Routes, Route, Link } from 'react-router-dom'

function Home() {
  return <h1>Home</h1>
}

function Novels() {
  return <h1>Novels</h1>
}

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/novels">Novels</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/novels" element={<Novels />} />
      </Routes>
    </>
  )
}

export default App