import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signin = () => {
  const [email, setEmail] = useState("")
  const [password, SetPassword] = useState("")
  // hooks to inform user
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")

  // Function to programatically redirect to a different component us
  const navigate = useNavigate()


  // function tohandle signin
  const submit = async (e) => {
    e.preventDefault()
    // console.log("Signin invoked")
    setLoading("Please wait as we sign you in")

    try {
      // prepare our data using the formData object
      // Formdata allows storing of key-value pairs by use of method append
      const data = new FormData()
      data.append("email", email)
      data.append("password", password)

      // sending post request to our flask api endpoint
      // axios is a library that help is sending odf different https request ei p[ost/get...
      // await is used in asynchronous function to pause for sometime untill the response has been received
      // reponse -anytime you make a request to server we will always have a response which will be stored in the response variable
      const response = await axios.post("https://maxlyne.alwaysdata.net/api/signin", data)
      console.log(response)
      setLoading("")
      // check if successful by use of response
      if (response.data.user) {
        // redirect to get products component
        navigate("/")
      } else {
        setError(response.data.message)
      }

    } catch (error) {
      setLoading("")
      

      setError(error.message)

    }

  }
  return (


    <div className="row mt-4 justify-content-center " >

      <div className="col-md-6 card shadow p-3 text-center  ">
        <h1 className="text-light ca-rd">Signin</h1>
        <h5 className="text-info">{loading}</h5>
        <h5 className="text-danger">{error}</h5>
        <form onSubmit={submit} className="page-color">

          {email}
          <input type="email" className="form-control" placeholder="Enter Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <br />
          {password}
          <input type="password" className="form-control" placeholder="Enter Password" required value={password} onChange={(e) => SetPassword(e.target.value)} />
          <br />

          <button type="submit" className="butt-on">Signin</button>
          <br /><br />
        </form>
        
        <p>Don't have an account <Link to={'/signup'} >Signup</Link></p>

      </div>

    </div>
  )
}
export default Signin;