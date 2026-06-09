import './Button.css';

export function Button({ children, onClick, variant = 'primary', className = '' }) {
  const baseClass = `btn btn-${variant} ${className}`;

  return (
    <button onClick={onClick} className={baseClass}>
      {children}
    </button>
  );
}
