// packages
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
// css
import './index.css';

export const DashboardLayout = () => {

	return (
		<div>
			<Outlet />
		</div>
	);
}