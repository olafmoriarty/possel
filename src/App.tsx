import { Outlet } from 'react-router';
import Annonse from './annonser/Annonse';
import './App.css';
import Toppfelt from './Toppfelt';

function App() {

	return (
    <>
		<Toppfelt />
		<main>
			<Annonse slot="3417099151" />
			<Outlet />
		</main>
    </>
	)
}

export default App;