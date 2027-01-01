import Annonse from './annonser/Annonse';
import './App.css';
import spillListe from './data/spill.json';
import { SpillType } from './typer/SpillType';

function App() {

	const spill : {[nøkkel : string] : SpillType} = spillListe;

	return (
    <>
		<header>
			<h1 className="omriss"><span className="domenenamn">Pøssel</span><span className="tld">.no</span></h1>
		</header>
		<main>
			<Annonse slot="3417099151" />
			<section className="dagens-spill">
				<h2 className="omriss">Dagens spill</h2>
				<nav className="spillrutenett">
					{Object.keys(spill).map(sp => <a href={`/${spill[sp].slug}/`} key={sp}>{spill[sp].navn}</a>)}
				</nav>
			</section>
		</main>
    </>
	)
}

export default App;