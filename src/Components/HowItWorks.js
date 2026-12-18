const HowItWorks = () =>{
    return(
        <section className="pt-9 pb-21">
            <div className="mx-auto mb-11.5 max-w-[640px] text-center">
                <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(1.75rem,3.6vw,2.5rem)] font-extrabold tracking-[-0.02em] text-[#0a2540]">How CivicResolve works</h2>
                <p className="mt-3 text-[1.05rem] text-[#5b7186]">From the moment you spot a problem to the day it is verified fixed — three simple steps, no office visits, no phone queues.</p>
            </div>
            <div className="mx-auto grid w-[min(1160px,100%-40px)] gap-6 md:grid-cols-3">
                <article className="relative rounded-2xl border border-[#e2eaf2] bg-white px-7 py-8">
                    <span className="absolute top-5.5 right-6.5 font-['Plus_Jakarta_Sans',sans-serif] text-[2.6rem] leading-none font-extrabold text-[#e7f0fa]">01</span>
                    <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#e8f2fe]">
                        <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                            <circle cx="12" cy="13" r="4" />
                        </svg>
                    </div>
                    <h3 className="mb-2.5 font-['Plus_Jakarta_Sans',sans-serif] text-[1.18rem] font-bold text-[#0a2540]">Report with evidence</h3>
                    <p className="leading-relaxed text-[#5b7186]">Describe the problem, attach a photo and pin the exact location. It takes less than a minute.</p>
                </article>
                <article className="relative rounded-2xl border border-[#e2eaf2] bg-white px-7 py-8">
                    <span className="absolute top-5.5 right-6.5 font-['Plus_Jakarta_Sans',sans-serif] text-[2.6rem] leading-none font-extrabold text-[#e7f0fa]">02</span>
                    <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#e8f2fe]">
                        <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="6" cy="6" r="3" />
                            <circle cx="6" cy="18" r="3" />
                            <circle cx="18" cy="12" r="3" />
                            <path d="M8.5 7.5 15.5 11M8.5 16.5 15.5 13" />
                        </svg>
                    </div>
                    <h3 className="mb-2.5 font-['Plus_Jakarta_Sans',sans-serif] text-[1.18rem] font-bold text-[#0a2540]">Smart routing and priority</h3>
                    <p className="leading-relaxed text-[#5b7186]">CivicResolve identifies the issue type, scores how urgent it is, and assigns the case to the right department automatically.</p>
                </article>
                <article className="relative rounded-2xl border border-[#e2eaf2] bg-white px-7 py-8">
                    <span className="absolute top-5.5 right-6.5 font-['Plus_Jakarta_Sans',sans-serif] text-[2.6rem] leading-none font-extrabold text-[#e7f0fa]">03</span>
                    <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#e8f2fe]">
                        <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" />
                            <path d="m9 11.5 2.2 2.2L15.5 9.4" />
                        </svg>
                    </div>
                    <h3 className="mb-2.5 font-['Plus_Jakarta_Sans',sans-serif] text-[1.18rem] font-bold text-[#0a2540]">Verified resolution</h3>
                    <p className="leading-relaxed text-[#5b7186]">The department uploads proof of the fix, and the case is checked and verified before closing. You can follow every step.</p>
                </article>
            </div>
        </section>
    )
}
export default HowItWorks;
