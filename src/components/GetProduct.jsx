import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const GetProducts = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState("")
    const [error, setError] = useState("")

    const navigate = useNavigate()

    const img_url = "https://maxlyne.alwaysdata.net/static/images/"

    const getProducts = async () => {
        setError("")
        setLoading("Wait as we load products...")
        try {
            const response = await axios.get("https://maxlyne.alwaysdata.net/api/get_product_details")
            console.log(response)
            setLoading("")
            setProducts(response.data)


        } catch (error) {
            setLoading("")
            setError(error.message)

        }

    }

    useEffect(() => {
        getProducts()
    }, [])


    return (
        <div>
            <div className='row mt-4 container-fluid '>
                <h2 className='browse-text mt-3 '><i><u>ELARA PRODUCTS</u></i> </h2>
                <h5 className='text-info'>{loading}</h5>
                <h5 className='text-danger'>{error}</h5>
                {/* map over products and display them */}
                                <section className="row mb-3 mt-3">
                    <div className='container-fluid'>
                        <div className="col-md-12">


                            {/* <!-- The carousel is the main element that entails the carousel itself, carousel inner and carousel item --> */}
                            <div className="carousel slide" data-bs-ride="carousel" id="mycarousel">
                                {/* <!-- The carousel slide enables the carousel items to slide from one to another -->
                    <!-- Wrapper  encloses the carousel items--> */}
                                <div className="carousel-inner " >
                                    {/* <!-- Carousel items this entails the pictures to be potrayed--> */}
                                    <div className="carousel-item active ">
                                        <img src="images/banner2...to start.webp" alt="advert1" className="carousel-img " />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="images/banner1.jpg" alt="slide2" className="carousel-img" />

                                    </div>
                                    <div className="carousel-item">
                                        <img src="images/amazing banner3.jpg" alt="slide3" className="w-100 d-block" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="images/banneranother.5.jpg" alt="slide4" className="w-100 d-block" />
                                    </div>

                                </div>
                            </div>
                            {/* <!-- Controllers --> */}
                            {/* <-- The className<carouusel-control-prev> aids in ensuring the previous icon or the next icon to be in line with the carousel for easy navigation by the person using the website  -->
                        <!-- the className<carousel-control-next-icon creates an icon for easier navigatikon --> */}
                            <a href="#mycarousel" data-bs-slide="prev" className="carousel-control-prev">
                                <span className="carousel-control-prev-icon bg-danger"></span>
                            </a>
                            <a href="#mycarousel" data-bs-slide="next" className="carousel-control-next">
                                <span className="carousel-control-next-icon bg-danger"></span>
                            </a>
                        </div>
                    </div>
                </section>

                {products.map((product) => (

                    <div className='justify-content-center col-md-3 page-color'>


                        <div className='card shadow  p-4 text-center mb-4 card-margin'>
                            <img src={img_url + product.product_photo} alt="" className='product_img mt-2' />
                            <div className='card-body'>
                                <h5 className='mt-2 '>{product.product_name}</h5>
                                <h5 className=' text-muted'>{product.product_description}</h5>
                                <b className='x-y mb-3'>Ksh:{product.product_cost}</b><br />
                                { }

                                <button className='butt-on ' onClick={() => navigate("/makepayment",

                                    { state: { product } })}>Buy Now</button>

                            </div>
                        </div>
                    </div>

                ))

                }

            </div>

        </div>
    )
}

export default GetProducts