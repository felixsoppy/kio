import Footer from "../Components/Footer"
import Reviews from "../Components/Reviews"
import WhatWeDo from "../Components/WhatWedo"
import WhoWeAre from "../Components/WhoWeAre"
import Hero1 from "../Components/Hero1"

const Home = () => {
    return (
        <div className="p-0">
           <Hero1 />
            <WhoWeAre />
            <WhatWeDo />
            <Reviews />
            <Footer />
        </div>
    )
}
export default Home 