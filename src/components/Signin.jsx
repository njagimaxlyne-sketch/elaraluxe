import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  // hooks to hold our inputs
  // hooks will be updated later in this program

  const [username, SetUsername] = useState("")
  const [email, SetEmail] = useState("")
  const [password, SetPassword] = useState("")
  const [phone, SetPhone] = useState("")

  // hooks to update the user on what is happening
  const [loading,setLoading]=useState("")
  const [error,setError]=useState("")
  const [success,setSuccess]=useState("")

  // async function -enables the wait so that it does not proceed with other lines of code until the response has been received because it coming from a different server and there maybe networks issues or slow
  const submit=async(e)=>{
    // the e.preventdefault()-prevents the form from reloading/clearing the hooks we have inserted
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading("Please wait as we register you...")

    try {
      // formdata object to store our key-value pairs
      const data=new FormData()

      // append the key-value pairs to our data objects
      data.append("username",username)
      data.append("email",email)
      data.append("phone",phone)
      data.append("password",password)

      // sending the post request to our flask api
      // axios is a library that helps us in making hrttps request post/get/put/delete etc
      const response=await axios.post("https://maxlyne.alwaysdata.net/api/signup",data)
      setLoading("")
      setSuccess(response.data.message)

      // clear our form
      SetUsername("")
      SetEmail("")
      SetPassword("")
      SetPhone("")

      
    } catch (error) {
      setError(error.message)
      
    }

  }

  return (
    <div className='row mt-4 justify-content-center  '>


      <div className='col-md-6 card shadow p-3 text-center ca-rd '>
        <h1 className="text-light ca-rd " ><i>Signup</i></h1>
        <h5 className="text-info">{loading}</h5>
        <h5 className="text-danger">{error}</h5>
        <h5 className="text-success">{success}</h5>
        <form onSubmit={submit} className="page-color">
          {username}
          <input type="text" className="form-control " placeholder="Enter Username" required value={username} onChange={(e)=>SetUsername(e.target.value)}/>
          <br />
          {email}
          <input type="email" className="form-control" placeholder="Enter Email" required value={email} onChange={(e)=>SetEmail(e.target.value)} />
          <br />
          {phone}
          <input type="tel" className="form-control" placeholder="Enter Phone" required value={phone} onChange={(e)=>SetPhone(e.target.value)}/>
          <br />
          {password}
          <input type="password"className="form-control" placeholder="Enter Password" required value={password} onChange={(e)=>SetPassword(e.target.value)} />
          <br /><br /><br />
        
          <button type='submit'className="butt-on ">Sign up</button>
          <br />
        </form>
        <p className="text-dark">Already have an account? <Link to={'/signin'}>Signin</Link></p>

      </div>

    </div>
  )
}
export default Signup;