import mobile from "../images/mobile.png"
import wdb1 from "../images/wdb1.jpg"
import wdb2 from "../images/wdb2.jpg"

const WeDbuild = () => {
    return <div>
        <div className="col-lg-10 mx-auto py-5 px-2">
            <div className="pb-3">
                <div className="text-center">
                    <span className=" fs-3 fw-bold ">
                        We Don't Just Build.
                    </span>
                    <p className="fs-3 fw-bold " style={{ color: "#815E9C" }}>We Elevate.</p>
                </div>

                <p>
                    Kio is a forward-thinking technology company dedicated to helping businesses and organizations thrive in the digital age
                    through innovative, reliable, and scalable technology solutions. We specialize in transforming ideas into impactful digital
                    experiences by combining creativity, technology, and strategic thinking </p>
                <p>Our team of designers, developers, and digital experts
                    works closely with clients to understand their goals and deliver customized solutions that drive growth, improve efficiency,
                    and strengthen brand presence. Whether it is building a professional website, creating a powerful business application, or
                    developing a complete digital strategy, Kio is committed to delivering excellence at every stage of the project.
                </p>
            </div>
            <div className="d-lg-flex gap-4 ">
                <div className="col-lg-6 d-flex" >
                    <div className="px-3 pb-5 pt-1 rounded-4 h-100 w-100 border" style={{ background: "#F4F1FCB2" }}>
                        <div className=" rounded-1  mb-3 d-flex justify-content-md-center align-items-center  mt-4" style={{ width: "35px ", height: "35px", background: "#FFFFFF80" }}>
                            <img className="w-50 " src={mobile}></img>
                        </div>
                        <p className="fs-5 fw-medium">Our Mission</p>
                        <p style={{ fontSize: "20px" }}>Our mission is to empower businesses with modern digital tools that enhance productivity, improve customer engagement, and position them for long-term success in an ever-evolving marketplace.</p>
                    </div>
                </div>
                <div className="col-lg-6 d-flex" >
                    <div className="px-3 pb-5 pt-1 rounded-4 h-100 w-100 border" style={{ background: "#F4F1FCB2" }}>
                        <div className=" rounded-1  mb-3 d-flex justify-content-md-center align-items-center  mt-4" style={{ width: "35px ", height: "35px", background: "#FFFFFF80" }}>
                            <img className="w-50 " src={mobile}></img>
                        </div>
                        <p className="fs-5 fw-medium">Our Vision</p>
                        <p style={{ fontSize: "20px" }}>To become a leading technology partner, empowering businesses and organizations through innovative digital solutions and transformative technology.</p>
                    </div>
                </div>
            </div>
            <div className="position-relative d-flex  mx-auto col-6 py-5" style={{ width: "60%", maxWidth: "500px", marginLeft: "-100px" }}>
                <img
                    style={{ marginLeft: "-70px" }}
                    className="d-block w-100 h-auto rounded-4"
                    src={wdb1}
                    alt="Kio digital solutions"
                />
                <img
                    className="position-absolute h-auto border border-4 border-white"
                    style={{
                        width: "70%",
                        top: "25%",
                        right: "-30%",
                    }}
                    src={wdb2}
                    alt="Kio technology solution"
                />
            </div>
        </div>
    </div>
}
export default WeDbuild