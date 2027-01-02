import { Link } from 'react-router';
import './Sladdactle.css';

const Sladdactle = () => {
	return (
		<section className="spill sladdactle">
			<h2 className="sladdactle-logo">Sladdactle</h2>
			<nav className="spillmeny">
				<ul>
					<li><a href="">Dagens oppgave</a></li>
					<li><a href="">Arkiv</a></li>
					<li><a href="">Evighetsmodus</a></li>
					<li><a href="">Hjelp</a></li>
					<li><Link to="/">Pøssel.no</Link></li>
				</ul>
			</nav>
		</section>
	)
}

export default Sladdactle;