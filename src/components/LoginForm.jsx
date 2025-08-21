import React, { useState } from 'react'

export default function LoginForm() {
  const [data, setData] = useState({ email: '', password: '' })
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  // Email: basic RFC-like pattern
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  // Password: at least 6 chars, must include letters and numbers
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?#&^_-]{6,}$/

  const validate = (values) => {
    const e = {}
    if (!values.email.trim()) {
      e.email = 'Email is required'
    } else if (!emailRegex.test(values.email.trim())) {
      e.email = 'Enter a valid email (e.g., name@example.com)'
    }

    if (!values.password) {
      e.password = 'Password is required'
    } else if (!passwordRegex.test(values.password)) {
      e.password = 'Min 6 chars, must include letters & numbers'
    }
    return e
  }

  const handleChange = (evt) => {
    const { name, value } = evt.target
    setData((prev) => ({ ...prev, [name]: value }))
    setSubmitted(false) // hide success on edit
  }

  const handleBlur = (evt) => {
    const { name } = evt.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validate({ ...data }))
  }

  const handleSubmit = (evt) => {
    evt.preventDefault()
    const e = validate(data)
    setErrors(e)

    if (Object.keys(e).length === 0) {
      setSubmitted(true)
      setSubmittedData({ ...data }) // snapshot to display below the form
    } else {
      // mark all as touched to show errors
      setTouched({ email: true, password: true })
      setSubmitted(false)
      setSubmittedData(null)
    }
  }

  const renderField = (id, label, type, placeholder = '') => {
    const showError = touched[id] && errors[id]
    return (
      <div className="form-row">
        <label htmlFor={id}>{label}</label>
        <input
          id={id}
          name={id}
          type={type}
          value={data[id]}
          placeholder={placeholder}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!showError}
          aria-describedby={showError ? `${id}-error` : undefined}
        />
        {showError && (
          <div className="error" id={`${id}-error`}>
            {errors[id]}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Login Form (Function Component)</h2>

      {submitted && (
        <div className="success" role="status">
          Login data submitted
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {renderField('email', 'Email', 'email', 'name@example.com')}
        {renderField('password', 'Password', 'password', 'Min 6 chars, letters+numbers')}

        <button className="btn" type="submit">Submit</button>
      </form>

      {/* Display user-entered data below form */}
      {submittedData && (
        <div className="preview">
          <h3>Submitted Data</h3>
          <div className="preview-row">
            <span>Email:</span>
            <code>{submittedData.email}</code>
          </div>
          <div className="preview-row">
            <span>Password:</span>
            <code>{submittedData.password}</code>
          </div>
        </div>
      )}
    </div>
  )
}
