import react from 'react'
import Icons from '../login-icons/Icons'
import Alert from '../alert/Alert'


export default function Login({ isResponseSuccessful, alert, handleOnChange, userDetail, toggleActive, loginUser }) {
  return (
    <>
      <div className="dont-acc">
        <h1 className='text-white display-5 fw-bold '>Hello Welcome!</h1>
        <p className='text-white fs-4 fw-medium'>Don't have an account?</p>
        <button className='dont-acc-btn ' onClick={toggleActive}>Register</button>
      </div>

      <div className="login-form">
        <div className="login-content ">
          <h1 className={`${isResponseSuccessful ? 'mb-0' : 'mb-5'} display-3 fw-bold`}>Login</h1>
          {isResponseSuccessful && <Alert alert={alert} />}
          <form onSubmit={loginUser}>
            <div className="inputs mb-4">
              <input type="email" name="email" id="Email" onChange={handleOnChange} value={userDetail.email} placeholder='Enter Email' required />
              <i className="fa-solid fa-user"></i>
            </div>
            <div className="inputs mb-4">
              <input type="Password" name="password" id="Password" onChange={handleOnChange} value={userDetail.password} placeholder='Enter Password' required />
              <i className="fa-solid fa-lock"></i>
            </div>
            <div className='text-center mb-3'>
              <a href="" className='text-decoration-none text-dark'>Forget Password?</a>
            </div>
            <button>Login</button>
          </form>
          <Icons />
        </div>
      </div>
    </>
  )
}
