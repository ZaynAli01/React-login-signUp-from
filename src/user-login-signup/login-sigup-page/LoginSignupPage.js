import React, { useState, useEffect } from 'react'
import Login from '../login/Login';
import SignUP from '../signup/SignUp';

export default function LoginSignupPage() {

  const [isActive, setActive] = useState(false)
  const [userDetail, setUserDetail] = useState({})
  const [isResponseSuccessful, setIsResponseSuccessful] = useState(false)
  const [alert, setAlert] = useState({})



  const handleOnChange = (event) => {
    setUserDetail({ ...userDetail, [event.target.name]: event.target.value });
  }

  const toggleActive = (event) => {
    const button = event.target
    button.disabled = true
    setActive(!isActive)
    setTimeout(() => { button.disabled = false }, 1000)
  }

  const loginUser = async (event) => {
    event.preventDefault();

    await fetch('http://localhost:4000/api/v1/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: {
          email: `${userDetail.email}`,
          password: `${userDetail.password}`,
        }
      }),
    })
      .then(async res => {
        if (res.status === 200) {
          setIsResponseSuccessful(true);
          setAlert({
            "msg": "Login Successful",
            'className': 'primary'
          })
          setTimeout(() => {
            setIsResponseSuccessful(false);
          }, 1500);
          let response = await res.json()
          localStorage.setItem("authToken", response.token);
          localStorage.setItem("user", JSON.stringify(response.user));
        }
        else {
          setIsResponseSuccessful(true)
          setAlert({
            "msg": "Invalid Credential",
            'className': 'danger'
          })
          setTimeout(() => {
            setIsResponseSuccessful(false);
          }, 1500);
        }
      }).catch((error) => {
        console.log(error)
      }
      );
  }

  const createUser = async (event) => {
    event.preventDefault();
    await fetch('http://localhost:4000/api/v1/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: userDetail
      }),
    })
      .then(async response => {
        const data = await response.json();

        if (!response.ok) {
          throw data;
        }
        return data
      })
      .then(data => {

        setIsResponseSuccessful(true);
        setAlert({
          "msg": "Register Successful",
          'className': 'primary'
        })
        setTimeout(() => {
          setIsResponseSuccessful(false);
        }, 1500);
      }).catch((error) => {
        setIsResponseSuccessful(true)
        const errorMessages = error?.errors?.join(', ') || "Something went wrong.";

        setAlert({
          "msg": errorMessages,
          'className': 'danger'
        })
        setTimeout(() => {
          setIsResponseSuccessful(false);
        }, 1500);
      }
      );
  }
  return (
    <div className="login-background">
      <div className={`wapper-box ${isActive ? 'active' : ''} shadow`} >
        <Login alert={alert} isResponseSuccessful={isResponseSuccessful} handleOnChange={handleOnChange} userDetail={userDetail} toggleActive={toggleActive} loginUser={loginUser} />

        <div className="toggle-box"></div>

        <SignUP alert={alert} isResponseSuccessful={isResponseSuccessful} handleOnChange={handleOnChange} userDetail={userDetail} toggleActive={toggleActive} createUser={createUser} />

      </div>
    </div>
  )
}
