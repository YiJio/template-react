// packages
import { Navigate } from 'react-router';

// /auth has no page of its own, so go straight to sign in
export const AuthPage = () => <Navigate to='/auth/signin' replace />;
