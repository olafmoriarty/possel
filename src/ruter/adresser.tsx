import { RouteObject } from 'react-router';
import App from '../App';
import Startside from '../Startside';

export const adresser : RouteObject[] = [ {
	path: '/',
	Component: App,
	children: [
		{
			index: true,
			Component: Startside,
		},
		{
			path: 'sladdactle',
			Component: () => <div>Test</div>
		}
	]
} ];