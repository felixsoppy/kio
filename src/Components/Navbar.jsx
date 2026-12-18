import logo from "../images/logo2.png"
import { Link } from "react-router-dom"

const Navbar = () => {
    return (
        <nav
            className="navbar navbar-expand-lg  round-lg-4 px-lg-3 px-0 py-0 text-center fixed-top "
            style={{ background: "#815E9C", fontFamily: "Plus Jakarta", top: "20px" }}
        >
            <div className="container-fluid ">
                <a className="navbar-brand  d-flex align-items-center text-white  me-0 p-0" href="#">
                    <img
                        src={logo}
                        className=" d-block"
                        style={{ width: "22px", objectFit: "contain" }}
                        alt="Kio Web Solutions logo"
                    />
                    <p className="mb-0 ms-2" style={{ fontSize: '16px' }}>Kio Web Solutions</p>
                </a>

                <button
                    className="navbar-toggler border-0 p-0 text-white"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNavDropdown"
                    aria-controls="navbarNavDropdown"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse justify-content-end" id="navbarNavDropdown">
                    <ul className="navbar-nav align-items-lg-center gap-lg-2">
                        <li className="nav-item">
                            <Link className="nav-link active text-white" style={{ fontSize: '16px' }} aria-current="page" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-white" style={{ fontSize: '16px' }} to="/about">About Us</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-white" style={{ fontSize: '16px' }} to="/service">Services</Link>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" style={{ fontSize: '16px' }} href="#">Contact Us</a>
                        </li>
                    </ul>
                </div>
              
            </div>
        </nav>
    )
}

export default Navbar
