import Hero2 from "../Components/Hero2"
import Navbar from "../Components/Navbar"
import Ourservice from "../images/OurService.jpg"

const OurService = () =>{
    return<div>
        <Navbar />
        <Hero2 title="Our Service" background={Ourservice} />
        
    </div>
}
export default OurService 