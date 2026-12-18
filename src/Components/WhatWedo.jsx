
import webdev from "../images/webdev.png"
import graphics from "../images/graphics.png"
import mobile from "../images/mobile.png"
import uiux from "../images/uiux.png"
import business from "../images/business.png"

const WhatWeDo = () => {
    return <div className="py-5 col-lg-10 mx-lg-auto  mx-2 ">
        <div className="text-center fs-2 fw-bold pb-4" >What <span style={{ color: "#815E9C" }}>We</span> Do</div>
        <div className="row col g-4 align-items-stretch">
            <div className="col-lg-4 d-flex">
                <div className="pt-lg-4 h-100 w-100 d-flex flex-column">
                    <p className="fs-4 fw-medium col-lg-9"> Innovating Your  <span style={{ color: "#815E9C" }}>Digital Future</span>. </p>
                    <p>Empowering businesses with innovative technology solutions for sustainable growth.</p>
                    <button className="text-white border-0" style={{ backgroundColor: "#815E9C", width: "140px", borderRadius: "10px " }}>Read More</button>
                </div>

            </div>
            <div className="col-lg-4 d-flex" >
                <div className="px-3 pb-5 pt-1 rounded-4 h-100 w-100" style={{ background: "#BFF3FF66" }}>
                    <div className=" rounded-1  mb-3 d-flex justify-content-md-center align-items-center  mt-4" style={{ width: "35px ", height: "35px", background: "#FFFFFF80" }}>
                        <img className="w-50 " src={webdev}></img>
                    </div>
                    <p className="fs-5 fw-medium">Website Design</p>
                    <p style={{ fontSize: "20px" }}>Have an idea worth building? Partner with us to create innovative solutions that drive growth and deliver lasting value.</p>
                </div>
            </div>
            <div className="col-lg-4 d-flex" >
                <div className="px-3 pb-5 pt-1 rounded-4 h-100 w-100" style={{ background: "#F1CFFF66" }}>
                    <div className=" rounded-1  mb-3 d-flex justify-content-md-center align-items-center  mt-4" style={{ width: "35px ", height: "35px", background: "#FFFFFF80" }}>
                        <img className="w-50 " src={graphics}></img>
                    </div>
                    <p className="fs-5 fw-medium">Graphics & Branding</p>
                    <p style={{ fontSize: "20px" }}>From logos and brand identities to eye-catching marketing materials, we create visuals that make your brand stand out.</p>
                </div>
            </div>
            <div className="col-lg-4 d-flex" >
                <div className="px-3 pb-5 pt-1 rounded-4 h-100 w-100" style={{ background: "#FF939366" }}>
                    <div className=" rounded-1  mb-3 d-flex justify-content-md-center align-items-center  mt-4" style={{ width: "35px ", height: "35px", background: "#FFFFFF80" }}>
                        <img className="w-50 " src={mobile}></img>
                    </div>
                    <p className="fs-5 fw-medium">Mobile Application</p>
                    <p style={{ fontSize: "20px" }}>We design and develop intuitive, high-performance mobile apps that engage users and help your business grow.</p>
                </div>
            </div>
            <div className="col-lg-4 d-flex" >
                <div className="px-3 pb-5 pt-1 rounded-4 h-100 w-100" style={{ background: "#815E9C66" }}>
                    <div className=" rounded-1  mb-3 d-flex justify-content-md-center align-items-center  mt-4" style={{ width: "35px ", height: "35px", background: "#FFFFFF80" }}>
                        <img className="w-50 " src={uiux}></img>
                    </div>
                    <p className="fs-5 fw-medium">UI/UX Design</p>
                    <p style={{ fontSize: "20px" }}>Great experiences start with great design. We create clean, engaging, and user-friendly interfaces that people love to use.</p>
                </div>
            </div>
            <div className="col-lg-4 d-flex" >
                <div className="px-3 pb-5 pt-1 rounded-4 h-100 w-100" style={{ background: "#FFFFB166" }}>
                    <div className=" rounded-1  mb-3 d-flex justify-content-md-center align-items-center  mt-4" style={{ width: "35px ", height: "35px", background: "#FFFFFF80" }}>
                        <img className="w-50 " src={business}></img>
                    </div>
                    <p className="fs-5 fw-medium">Business Automation</p>
                    <p style={{ fontSize: "20px" }}>We build custom automation solutions that simplify processes, enhance collaboration, and help your business operate more efficiently.</p>
                </div>
            </div>

        </div>
    </div>

}
export default WhatWeDo