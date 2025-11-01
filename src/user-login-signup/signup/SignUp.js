import React from 'react'
import Alert from '../alert/Alert'
export default function SignUP({ isResponseSuccessful, alert, userDetail, toggleActive, handleOnChange, createUser }) {
  return (
    <>
      <div className="register-form">
        <div className="login-content">
          <h1 className={`${!isResponseSuccessful ? 'mb-5' : 'mb-3'} display-3 fw-bold`}>SignUp</h1>
          {isResponseSuccessful && <Alert alert={alert} />}

          <form onSubmit={createUser}>
            <div className="inputs mb-4">
              <input type="text" name="full_name" value={userDetail.full_name} id="Username" placeholder='Username' onChange={handleOnChange} required />
              <i className="fa-solid fa-user"></i>
            </div>
            <div className="inputs mb-4">
              <input type="email" name="email" id="Email1" value={userDetail.email} placeholder='Email' onChange={handleOnChange} required />
              <i className="fa-solid fa-envelope"></i>
            </div>
            <div className="inputs mb-4">
              <input type="Password" name="password" value={userDetail.password} id="Password" placeholder='Password' onChange={handleOnChange} minLength={8} />
              <i className="fa-solid fa-lock"></i>
            </div>
            <div className="inputs mb-4">
              <input type="Password" name="password_confirmation" value={userDetail.password_confirmation} id="password_confirmation" placeholder='Password Confirmation' onChange={handleOnChange} minLength={8} />
              <i className="fa-solid fa-lock"></i>
            </div>
            <button>SignUp</button>
          </form>
        </div>
      </div>

      <div className="already-acc">
        <h1 className='text-white display-5 fw-bold '>Hello Welcome!</h1>
        <p className='text-white fs-4 fw-medium'>Already have an account?</p>
        <button className='dont-acc-btn ' onClick={toggleActive}>Login</button>
      </div>
    </>
  )
}
