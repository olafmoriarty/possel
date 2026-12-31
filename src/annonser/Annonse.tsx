import { Adsense } from "@ctrl/react-adsense";

const Annonse = ( eigenskapar : { slot : string } ) => {

	const adsenseClient = 'ca-pub-5342257178628387';

	return <section className="annonseboks">
		<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5342257178628387"
			crossOrigin="anonymous"></script>
		<Adsense
			client={adsenseClient}
			slot={eigenskapar.slot}
			adTest="on"
			responsive="true"
		/>
	</section>;
}

export default Annonse;