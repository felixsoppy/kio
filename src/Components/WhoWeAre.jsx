import combine from "../images/combine.png"

const WhoWeAre = () =>{
    return<div className="col-lg-10 mx-auto py-5 px-2  ">
                <div >
                    <p className="text-center fs-2 fw-bold pb-4">Who <span style={{ color: "#815E9C" }}>we are</span> </p>
                </div>
                <div className="row col-12">
                    <div className="col-lg-7 mx-auto">
                        <img
                            className="img-fluid d-block mx-auto"
                            style={{ width: "108%", maxWidth: "500px", height: "auto" }}
                            src={combine}
                            alt="Combined services illustration"
                        />

                    </div>
                    <div className="col-lg-5 pt-4 text-center text-lg-center">
                        <span className="fs-2 fw-medium ">
                            We Don't Just </span> <p className="fs-2 fw-medium pb-3 ">Build. <span style={{ color: "#815E9C" }}>We Elevate.</span>
                        </p>
                        <p className="col-12 tex-lg-center pb-5 ">Kio is a forward-thinking technology company dedicated to helping businesses and organizations thrive in the digital age through innovative, reliable, and scalable technology solutions. We specialize in
                            transforming ideas into impactful digital experiences by combining creativity, technology, and strategic thinking
                        </p>
                        <div className="d-flex justify-content-lg-start justify-content-center">
                            <button className="text-white border-0" style={{ backgroundColor: "#815E9C", width: "140px", borderRadius: "10px " }}>Read More</button>
                        </div>
                    </div>
                </div>
            </div>

}
export default WhoWeAre