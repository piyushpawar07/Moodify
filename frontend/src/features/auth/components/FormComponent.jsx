
const FormComponent = ({ label, type, name, placeholder,value,onChange }) => {
  return (
    <div>
       <div className="form-group">
            <label>{label}</label>
            <input 
                value={value}
                onChange={onChange}
                type={type} 
                name={name} 
                placeholder={placeholder} 
            />
       </div>
    </div>
  )
}

export default FormComponent
