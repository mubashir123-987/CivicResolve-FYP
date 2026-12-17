import heroImg from "url:../assets/hero.webp";
const Hero = () =>{
    return(
        <section>
            <img src={heroImg} alt="Murree Road, Rawalpindi"  />
            <div>
                <span>Now serving Rawalpindi</span>
                <h1>See it. Report it. Track the fix.</h1>
                <p>CivicResolve lets Rawalpindi citizens report road, water, waste, streetlight and other civic problems with photo evidence. Every case is classified, prioritized and routed to the responsible department — and verified before it is closed.</p>
             <div>
                <button>Report Issue</button>
                 <button>View Live Map</button>
             </div>
            </div>
        </section>
    )
}
export default Hero;