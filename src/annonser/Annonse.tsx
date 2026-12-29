import { Adsense } from "@ctrl/react-adsense";

const Annonse = () => {

	return <section className="annonseboks">
		<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5342257178628387"
			crossOrigin="anonymous"></script>
		<Adsense
			client="ca-pub-5342257178628387"
			slot="3417099151"
			adTest="on"
			responsive="true"
		/>
	</section>;
}

export default Annonse;