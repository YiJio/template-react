// css
import './styles.css';

export const Button = ({ variant = 'primary', className = '', type = 'button', ...props }) => (
	<button type={type} className={`button button--${variant} ${className}`} {...props} />
);
