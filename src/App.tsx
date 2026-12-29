import Annonse from './annonser/Annonse';
import './App.css'

function App() {

  return (
    <>
		<header>
			<h1 className="omriss"><span className="domenenamn">Pøssel</span><span className="tld">.no</span></h1>
		</header>
		<main>
			<Annonse />
			<section className="dagens-spill">
				<h2 className="omriss">Dagens spill</h2>
				<nav className="spillrutenett">
					<a href="">Test</a>
					<a href="">Test</a>
					<a href="">Test</a>
					<a href="">Test</a>
					<a href="">Test</a>
					<a href="">Test</a>
				</nav>
			</section>
		</main>
    </>
  )
}

export default App;