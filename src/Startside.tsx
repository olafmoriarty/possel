import { Link } from 'react-router';
import spillListe from './data/spill.json';
import { SpillType } from './typer/SpillType';

const Startside = () => {
	const spill : {[nøkkel : string] : SpillType} = spillListe;

	return (
		<section className="dagens-spill">
			<h2 className="omriss">Dagens spill</h2>
			<nav className="spillrutenett">
				{Object.keys(spill).map(sp => <Link to={`/${spill[sp].slug}/`} key={sp}>
					<div className="sladdactle-logo">{spill[sp].navn}</div>
				</Link>)}
			</nav>
		</section>
	);
}

export default Startside;