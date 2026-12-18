import profile from "../images/profile2.jpg"

const Reviews = () => {
    return <div className=" col-lg-10 mx-auto py-5">
        <div>
            <p className="text-center fs-3 fw-medium pb-3">Reviews From  <span style={{ color: "#815E9C" }}>Our Clients</span> </p>
        </div>
        <div className="row col g-4 align-items-stretch px-2">
            <div className="col-lg-4 d-flex" >
                <div className="px-3 pb-3 pt-1 rounded-4 h-100 w-100" style={{ background: "#BFF3FF66" }}>
                    <p className="pt-5 text-center" style={{ fontSize: "17px" }}>We are thrilled with the website created by sunmence. Their team displayed a remarkable level of creativity,
                        innovation, and technical prowess. They not only captured the essence of our business but also designed a user-friendly interface
                        that engages our visitors.
                    </p>
                    <div className="d-flex justify-content-center pt-4  ">
                        <div className=" pt-1 " style={{ width: "40px", height: '50px' }}>
                            <img className="h-auto rounded-2" style={{ width: "35px", }} src={profile}></img>
                        </div>
                        <div className="ms-2">
                            < span className="fs-6 fw-medium">Alex Ifeaniyi </span >
                            <p >CEO, of Lexiskitchenventures</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 d-flex" >
                <div className="px-3 pb-3 pt-1 rounded-4 h-100 w-100" style={{ background: "#F1CFFF66" }}>
                    <p className="pt-5 text-center" style={{ fontSize: "17px" }}>We are thrilled with the website created by sunmence. Their team displayed a remarkable level of creativity,
                        innovation, and technical prowess. They not only captured the essence of our business but also designed a user-friendly interface that engages
                        our visitors.
                    </p>
                    <div className="d-flex justify-content-center pt-4  ">
                        <div className=" pt-1 " style={{ width: "40px", height: '50px' }}>
                            <img className="h-auto rounded-2" style={{ width: "35px", }} src={profile}></img>
                        </div>
                        <div className="ms-2">
                            < span className="fs-6 fw-medium">Alex Ifeaniyi </span >
                            <p >CEO, of Lexiskitchenventures</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-lg-4 d-flex" >
                <div className="px-4 pb-3 pt-1 rounded-4 h-100 w-100  " style={{ background: "#FFFFB166" }}>
                    <p className="pt-5 text-center" style={{ fontSize: "17px" }}>We are thrilled with the website created by sunmence. Their team displayed a remarkable level of creativity, innovation,
                        and technical prowess. They not only captured the essence of our business but also designed a user-friendly interface that engages our visitors.
                    </p>
                    <div className="d-flex justify-content-center pt-4  ">
                        <div className=" pt-1 " style={{ width: "40px", height: '50px' }}>
                            <img className="h-auto rounded-2" style={{ width: "35px", }} src={profile}></img>
                        </div>
                        <div className="ms-2">
                            < span className="fs-6 fw-medium">Alex Ifeaniyi </span >
                            <p >CEO, of Lexiskitchenventures</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>

}
export default Reviews
