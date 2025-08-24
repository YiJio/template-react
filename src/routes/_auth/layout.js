// packages
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
// css
import './index.css';

export const AuthLayout = () => {

	return (
		<div>
			<Outlet />
		</div>
	);
}