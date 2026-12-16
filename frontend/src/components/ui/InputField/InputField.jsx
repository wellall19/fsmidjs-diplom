import './InputField.css'

function InputField({label, type='text', id, name, className='', placeholder}) {
    return (
        <div className={`input-field ${className}`}>
            <label htmlFor={id}>{label}</label>
            <input 
                className='input-field-control'
                type={type}
                id={id}
                name={name}
                placeholder={placeholder}/>
        </div>
    )
}

export default InputField