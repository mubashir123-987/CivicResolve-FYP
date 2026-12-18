import heroImg from "url:../assets/hero.webp";
const Hero = () =>{
    return(
        <section className="relative overflow-hidden bg-[#0a2540] text-white after:absolute after:inset-0 after:bg-[linear-gradient(100deg,rgba(10,37,64,0.93)_0%,rgba(10,37,64,0.82)_46%,rgba(10,37,64,0.45)_100%)] after:content-['']">
            <img src={heroImg} alt="Murree Road, Rawalpindi" className="absolute inset-0 h-full w-full object-cover object-[center_42%]" />
            <div className="relative z-[2] mx-auto w-[min(1160px,100%-40px)] pt-[88px] pb-[70px]">
                <span className="mb-[22px] inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-[7px] text-[0.85rem] font-semibold text-[#dceBfa] before:h-2 before:w-2 before:rounded-full before:bg-[#5ea9f8] before:content-['']">Now serving Rawalpindi</span>
                <h1 className="max-w-[720px] font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(2.35rem,5.6vw,3.9rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-white">See it. Report it. Track the fix.</h1>
                <p className="mt-5 max-w-[620px] text-[clamp(1.02rem,2vw,1.16rem)] leading-relaxed text-[#d7e6f5]">CivicResolve lets Rawalpindi citizens report road, water, waste, streetlight and other civic problems with photo evidence. Every case is classified, prioritized and routed to the responsible department — and verified before it is closed.</p>
             <div className="mt-[34px] flex flex-wrap gap-3.5">
                <button className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0070f3] px-[22px] py-3 text-[0.98rem] font-bold text-white shadow-[0_8px_20px_rgba(0,112,243,0.28)] hover:bg-[#005fd1]">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
                        <circle cx="12" cy="10" r="2.6" />
                    </svg>
                    Report Issue
                </button>
                 <button className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-[1.5px] border-white/75 bg-white/10 px-[22px] py-3 text-[0.98rem] font-bold text-white hover:bg-white/20">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" />
                        <path d="M9 4v14M15 6v14" />
                    </svg>
                    View Live Map
                </button>
             </div>
            </div>
        </section>
    )
}
export default Hero;
