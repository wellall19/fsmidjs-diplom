import './Button.css'

function Button({
    children, 
    variant = "primary",
    type = "button", 
    disabled = false, 
    className = '', 
    onClick }) {
    return (
        <button 
            className={`button button-${variant} ${className}`}
            type='button'
            disabled = {disabled}
            onClick={onClick}
            >
            {children}
        </button>
    )
}

export default Button