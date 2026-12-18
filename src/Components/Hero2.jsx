const Hero2 =({title,background})=>{
    return<div>
        <div
        className="d-flex align-items-center justify-content-center"
        style={{
            backgroundImage:`linear-gradient(rgba(11,5,5,0.6), rgba(0,0,0,0.6)), url(${background})`,
            backgroundSize:"cover",
            backgroundPosition:"center",
            height:"clamp(220px, 35vw, 400px)"
            
        }}
        >
            <div className="pt-4">
                <p className="mb-0 text-white text-center fs-2 fw-bold pt-5">{title}</p>
            </div>
        </div>

    </div>
}
export default Hero2