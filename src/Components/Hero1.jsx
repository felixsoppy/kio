import Navbar from "../Components/Navbar"
import background from "../images/backgrond.jpg"
import vector from "../images/vector.png"
import global from "../images/global.png"
import bolt from "../images/bolt.png"

const Hero1 = () =>{
    return <div className="">
         <div
                className="pt-lg-4"
                style={{
                    backgroundImage: `linear-gradient(rgba(11, 5, 5, 0.6), rgba(0, 0, 0, 0.6)), url(${background})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "auto",
                }}
            >
                <Navbar className=" " />
                <div className="col-lg-9 col-12 mx-auto py-5" >
                    <div className="py-5">
                        <div className="pt-lg-5">
                            <p className="border col-5 col-lg-2 mx-auto text-center rounded-4" style={{ color: '#F3E015', fontSize: '14px' }}>Premium Tech Agency</p>
                            <div className="text-center">
                                <span className="fs-1 fw-medium   text-white">Elevating Your Business </span>
                                <p className="fs-1 fw-medium   text-white">to the Global Digital Stage.</p>
                            </div>
                            <p className="text-white text-center col-lg-5 col-8 mx-auto pb-5">
                                From concept to code, Kio Web Solutions builds the digital infrastructure your brand needs to scale.
                            </p>
                            <div className="col-lg-5 col-10 mx-auto d-flex mt-3 justify-content-between ">
                                <button className="border-0 rounded-2 px-2 text-white" style={{ backgroundColor: "#815E9C", width: "170px", fontSize: "14px" }}>Book a Consultation</button>
                                <button className="border-0 rounded-2 px-2 text-white " style={{ backgroundColor: "#a09fa0", width: "170px", maxWidth: "", fontSize: "14px" }}>Explore Services</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <div style={{ background: "#F9F8FDB2" }}>
                <div className="col-lg-10 mx-auto py-5 px-2" >
                    <div className="row row-cols-1 row-cols-lg-3 g-4">
                        <div className="col-lg-4 d-flex">
                            <div
                                className="col-3 d-flex justify-content-center align-items-center flex-shrink-0 pt-1"
                                style={{ backgroundColor: "#815E9C80", borderRadius: "30%", width: "40px", height: "40px" }}
                            >
                                <img src={vector} alt="" style={{ width: "20px", height: "20px", objectFit: "contain" }} />
                            </div>
                            <div className="col-9 ms-2">
                                <h5>Years of Experience</h5>
                                <p className="col-lg-12">A decade of delivery excellence in a complex software architecture</p>
                            </div>
                        </div>

                        <div className="col-lg-4 d-flex">
                            <div
                                className="col-3 d-flex justify-content-center align-items-center flex-shrink-0 pt-1"
                                style={{ backgroundColor: "#815E9C80", borderRadius: "30%", width: "50px", height: "50px" }}
                            >
                                <img src={global} alt="" style={{ width: "20px", height: "20px", objectFit: "contain" }} />
                            </div>
                            <div className="col-9 ms-2">
                                <h5>Global Awareness</h5>
                                <p className="col-lg-12">Serving diverse industries and clients across different countries worldwide</p>
                            </div>
                        </div>

                        <div className="col-lg-4 d-flex">
                            <div
                                className="col-3 d-flex justify-content-center align-items-center flex-shrink-0 pt-1"
                                style={{ backgroundColor: "#815E9C80", borderRadius: "30%", width: "50px", height: "50px" }}
                            >
                                <img src={bolt} alt="" style={{ width: "20px", height: "20px", objectFit: "contain" }} />
                            </div>
                            <div className="col-9 ms-2">
                                <h5>Excellent Delivery</h5>
                                <p className="col-lg-12">Fast-paced, agile methodologies ensuring high-quality, on-time launches</p>
                            </div>
                        </div>
                    </div>
                    </div>


                </div>
    </div>
}
export default Hero1