import React, { Component } from 'react'

export default class SignupForm extends Component {
  constructor(props) {
    super(props)
    this.state = {
      data: {
        name: '',
        age: '',
        dob: '',
        contact: '',
        email: '',
        password: '',
      },
      errors: {},
      submitted: false,
      touched: {},
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target
    this.setState((prev) => ({
      data: { ...prev.data, [name]: value },
      submitted: false, // reset success on edits
    }))
  }

  handleBlur = (e) => {
    const { name } = e.target
    this.setState(
      (prev) => ({ touched: { ...prev.touched, [name]: true } }),
      () => {
        // validate single field on blur
        const errors = this.validate(this.state.data)
        this.setState({ errors })
      }
    )
  }

  // Helper to compute age from a DOB (YYYY-MM-DD)
  calculateAge = (dobStr) => {
    if (!dobStr) return null
    const dob = new Date(dobStr)
    if (isNaN(dob.getTime())) return null
    const today = new Date()
    let age = today.getFullYear() - dob.getFullYear()
    const m = today.getMonth() - dob.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--
    }
    return age
  }

  validate = (data) => {
    const errors = {}

    // Name: required, letters/spaces, min 2
    if (!data.name.trim()) {
      errors.name = 'Name is required'
    } else if (!/^[A-Za-z ]{2,}$/.test(data.name.trim())) {
      errors.name = 'Use letters/spaces, at least 2 chars'
    }

    // Age: required, 1..120
    if (!String(data.age).trim()) {
      errors.age = 'Age is required'
    } else if (!/^\d{1,3}$/.test(String(data.age).trim())) {
      errors.age = 'Age must be a number'
    } else {
      const ageNum = Number(data.age)
      if (ageNum < 1 || ageNum > 120) {
        errors.age = 'Age must be between 1 and 120'
      }
    }

    // DOB: required, must be in the past; soft-check vs age
    if (!data.dob) {
      errors.dob = 'Date of birth is required'
    } else {
      const dobDate = new Date(data.dob)
      const today = new Date()
      if (isNaN(dobDate.getTime())) {
        errors.dob = 'Invalid date'
      } else if (dobDate >= today) {
        errors.dob = 'DOB must be in the past'
      } else {
        const ageFromDob = this.calculateAge(data.dob)
        if (
          ageFromDob != null &&
          String(data.age).trim() &&
          Math.abs(Number(data.age) - ageFromDob) > 1
        ) {
          errors.dob = `DOB and age look inconsistent (calculated ~${ageFromDob})`
        }
      }
    }

    // Contact: required, 10–15 digits (you can relax as needed)
    if (!data.contact.trim()) {
      errors.contact = 'Contact is required'
    } else if (!/^\d{10,15}$/.test(data.contact.trim())) {
      errors.contact = 'Contact must be 10–15 digits'
    }

    // Email: required, simple pattern
    if (!data.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = 'Enter a valid email'
    }

    // Password: required, >=6, must have letter+number
    if (!data.password) {
      errors.password = 'Password is required'
    } else {
      if (data.password.length < 6) {
        errors.password = 'At least 6 characters'
      } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(data.password)) {
        errors.password = 'Include letters and numbers'
      }
    }

    return errors
  }

  handleSubmit = (e) => {
    e.preventDefault()
    const errors = this.validate(this.state.data)
    if (Object.keys(errors).length === 0) {
      this.setState({ errors: {}, submitted: true })
      // You can send this.state.data to your API here.
      // console.log('Form data:', this.state.data)
    } else {
      this.setState({ errors, submitted: false, touched: {
        name: true, age: true, dob: true, contact: true, email: true, password: true
      }})
    }
  }

  renderField = (id, label, type, placeholder = '') => {
    const { data, errors, touched } = this.state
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
          onChange={this.handleChange}
          onBlur={this.handleBlur}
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

  render() {
    const { submitted, errors } = this.state
    const hasErrors = Object.keys(errors).length > 0

    return (
      <div className="card">
        <h2>Signup Form (Class Component)</h2>

        {submitted && !hasErrors && (
          <div className="success" role="status">
            Form is submitted
          </div>
        )}

        <form onSubmit={this.handleSubmit} noValidate>
          {this.renderField('name', 'Name', 'text', 'e.g., John Doe')}
          {this.renderField('age', 'Age', 'number', 'e.g., 23')}
          {this.renderField('dob', 'Date of Birth', 'date')}
          {this.renderField('contact', 'Contact', 'text', '10–15 digits')}
          {this.renderField('email', 'Email', 'email', 'name@example.com')}
          {this.renderField('password', 'Password', 'password', 'Min 6 chars, letters+numbers')}

          <button type="submit" className="btn">
            Submit
          </button>
        </form>
      </div>
    )
  }
}
