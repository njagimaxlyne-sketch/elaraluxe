import axios from "axios"
import { useState } from "react"
// import { useNavigate } from "react-router-dom"

const AddProduct = () => {

  const [product_name, setProductname] = useState("")
  const [product_description, setProductdescription] = useState("")
  const [product_cost, setProductcost] = useState("")
  const [product_photo, setProductphoto] = useState("")

  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const submit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading("Please wait as we add your product.....")
    // const navigate=useNavigate()
    try {
      const data = new FormData()
      data.append("product_name", product_name)
      data.append("product_description", product_description)
      data.append("product_cost", product_cost)
      data.append("product_photo", product_photo)

      const response = await axios.post("https://maxlyne.alwaysdata.net/api/add_product", data)
      console.log(response)

      setSuccess(response.data.message)

      // clear hooks
      setProductcost("")
      setProductdescription("")
      setProductname("")
      setProductphoto("")

    } catch (error) {
      setLoading("")
      setError(error.message)

    }




  }
  return (
    <div className="row mt-4 justify-content-center  ">
      <div className="card shadow text-center p-4 col-md-6  ">
        <h1 className="text-light ca-rd"><i>Add product</i></h1>
        <h5>{error}</h5>
        <h5>{loading}</h5>
        <h5>{success}</h5>
        <h6 className="text-info">{loading}</h6>
        <h6 className="text-danger">{error}</h6>
        <h6 className="text-success">{success}</h6>


        <form onSubmit={submit} className="page-color">
          {product_name}
          <input type="text" placeholder="Enter product name" className="form-control" required value={product_name} onChange={(e) => setProductname(e.target.value)} />
          <br />
          {product_description}
          <input type="text" placeholder="Describe your product" className="form-control" required value={product_description} onChange={(e) => setProductdescription(e.target.value)} />
          <br />
          {product_cost}
          <input type="number" placeholder="Product cost" className="form-control" required value={product_cost} onChange={(e) => setProductcost(e.target.value)} />
          <br />
          <p className="browse-text">Browse/upload Product Photo</p>

          <input type="file" className="form-control" required accept="image/*" onChange={(e) => setProductphoto(e.target.files[0])} />
          <br /><br />

          <button type="submit" className="butt-on">Upload Photo</button>

        </form>
      </div>
    </div>
  )
}
export default AddProduct;