import './RoundButton.css'

function RoundButton({children, className='', variant, type='button', disabled=false, ariaLabel, onClick}) {
    return(
        <button 
            className={`round-button round-button-${variant} ${className}`}     
            type={type} 
            disabled={disabled}
            onClick={onClick}
            aria-label={ariaLabel}>
                {children}
        </button>
    )
}

export default RoundButton