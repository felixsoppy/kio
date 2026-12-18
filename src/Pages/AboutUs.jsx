import Achievement from "../Components/Achievement"
import Footer from "../Components/Footer"
import Hero2 from "../Components/Hero2"
import Navbar from "../Components/Navbar"
import WeDbuild from "../Components/weDbuild"
import AboutBg from "../images/AboutBg.jpg"

const AboutUs =() =>{
    return<div>
        <Navbar />
        <Hero2 title="About Us" background={AboutBg} />
        <WeDbuild />
        <Achievement />
        <Footer />

    </div>
}
export default AboutUs