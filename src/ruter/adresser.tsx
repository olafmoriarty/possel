import { lazy } from 'react';
import { RouteObject } from 'react-router';
import App from '../App';
import Startside from '../Startside';
const Sladdactle = lazy(() => import('../spill/sladdactle/Sladdactle'));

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
			Component: Sladdactle,
		}
	]
} ];