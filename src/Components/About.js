const About = () =>{
    return (
        <>
            <div className="bg-[#0a2540] py-18 pb-16 text-white">
                <div className="mx-auto w-[min(1160px,100%-40px)]">
                    <h1 className="font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(2rem,4.6vw,3rem)] font-extrabold tracking-[-0.02em]">About CivicResolve</h1>
                    <p className="mt-4 max-w-[680px] text-[1.08rem] text-[#d7e6f5]">CivicResolve is an intelligent web platform for civic issue reporting, prioritization and resolution verification, built for the citizens of Rawalpindi.</p>
                </div>
            </div>
            <section className="pt-16 pb-21">
                <div className="mx-auto w-[min(1160px,100%-40px)]">
                    <div className="grid gap-6 md:grid-cols-2">
                        <article className="rounded-2xl border border-[#e2eaf2] bg-white p-8">
                            <h2 className="mb-3.5 font-['Plus_Jakarta_Sans',sans-serif] text-[1.35rem] font-bold text-[#0a2540]">The Problem</h2>
                            <p className="text-[#5b7186]">Broken roads, overflowing garbage, blocked drains and dead streetlights are part of daily life in Rawalpindi. Citizens often do not know which department is responsible, complaints get lost between offices, and there is rarely any proof that a reported problem was actually fixed.</p>
                            <p className="mt-3 text-[#5b7186]">Without one clear channel, the same issue is reported again and again — or not reported at all.</p>
                        </article>
                        <article className="rounded-2xl border border-[#e2eaf2] bg-white p-8">
                            <h2 className="mb-3.5 font-['Plus_Jakarta_Sans',sans-serif] text-[1.35rem] font-bold text-[#0a2540]">How CivicResolve Helps</h2>
                            <ul className="list-none">
                        <li className="relative py-2.25 pl-7.5 text-[#5b7186]">
                            <span className="absolute top-3.5 left-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#e8f2fe]">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                            </span>
                            <b className="text-[#0a2540]">One place to report</b> — photo evidence and an exact location pin for every case.
                        </li>
                        <li className="relative py-2.25 pl-7.5 text-[#5b7186] border-t border-[#f6f9fc]">
                            <span className="absolute top-3.5 left-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#e8f2fe]">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                            </span>
                            <b className="text-[#0a2540]">Smart classification</b> — the issue type is identified automatically from your description.
                        </li>
                        <li className="relative py-2.25 pl-7.5 text-[#5b7186] border-t border-[#f6f9fc]">
                            <span className="absolute top-3.5 left-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#e8f2fe]">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                            </span>
                            <b className="text-[#0a2540]">Priority scoring</b> — urgent and dangerous problems move to the front of the queue.
                        </li>
                        <li className="relative py-2.25 pl-7.5 text-[#5b7186] border-t border-[#f6f9fc]">
                            <span className="absolute top-3.5 left-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#e8f2fe]">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                            </span>
                            <b className="text-[#0a2540]">Department routing</b> — each case goes straight to the department that owns it.
                        </li>
                        <li className="relative py-2.25 pl-7.5 text-[#5b7186] border-t border-[#f6f9fc]">
                            <span className="absolute top-3.5 left-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#e8f2fe]">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                            </span>
                            <b className="text-[#0a2540]">Verified resolution</b> — a case closes only after proof of the fix is checked.
                        </li>
                        <li className="relative py-2.25 pl-7.5 text-[#5b7186] border-t border-[#f6f9fc]">
                            <span className="absolute top-3.5 left-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#e8f2fe]">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                            </span>
                            <b className="text-[#0a2540]">Live map and tracking</b> — follow your case from report to resolution.
                        </li>
                            </ul>
                        </article>
                    </div>
                </div>
            </section>
            <section className="pb-21">
                <div className="mx-auto w-[min(1160px,100%-40px)]">
                    <div className="mx-auto mb-11.5 max-w-[640px] text-center">
                        <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(1.75rem,3.6vw,2.5rem)] font-extrabold tracking-[-0.02em] text-[#0a2540]">Our Team</h2>
                        <p className="mt-3 text-[1.05rem] text-[#5b7186]">BSCS, UIIT — PMAS-Arid Agriculture University, Rawalpindi.</p>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-5 py-7.5 text-center">
                    <div className="mx-auto mb-4 grid h-18.5 w-18.5 place-items-center rounded-full bg-[#0a2540] font-['Plus_Jakarta_Sans',sans-serif] text-[1.35rem] font-extrabold text-white">MM</div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.02rem] font-bold text-[#0a2540]">Muhammad Mubashir</h3>
                    <p className="mt-1.25 text-[0.88rem] text-[#5b7186]">23-ARID-711</p>
                    <span className="mt-3 inline-block rounded-full bg-[#e8f2fe] px-3 py-1 text-[0.75rem] font-bold text-[#0058c7]">Team Member</span>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-5 py-7.5 text-center">
                    <div className="mx-auto mb-4 grid h-18.5 w-18.5 place-items-center rounded-full bg-[#0a2540] font-['Plus_Jakarta_Sans',sans-serif] text-[1.35rem] font-extrabold text-white">MS</div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.02rem] font-bold text-[#0a2540]">Muhammad Soban</h3>
                    <p className="mt-1.25 text-[0.88rem] text-[#5b7186]">23-ARID-681</p>
                    <span className="mt-3 inline-block rounded-full bg-[#e8f2fe] px-3 py-1 text-[0.75rem] font-bold text-[#0058c7]">Team Member</span>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-5 py-7.5 text-center">
                    <div className="mx-auto mb-4 grid h-18.5 w-18.5 place-items-center rounded-full bg-[#0a2540] font-['Plus_Jakarta_Sans',sans-serif] text-[1.35rem] font-extrabold text-white">MF</div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.02rem] font-bold text-[#0a2540]">Muhammad Faraz</h3>
                    <p className="mt-1.25 text-[0.88rem] text-[#5b7186]">23-Arid-646</p>
                    <span className="mt-3 inline-block rounded-full bg-[#e8f2fe] px-3 py-1 text-[0.75rem] font-bold text-[#0058c7]">Team Member</span>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-5 py-7.5 text-center">
                    <div className="mx-auto mb-4 grid h-18.5 w-18.5 place-items-center rounded-full bg-[#0070f3] font-['Plus_Jakarta_Sans',sans-serif] text-[1.35rem] font-extrabold text-white">IR</div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.02rem] font-bold text-[#0a2540]">Miss Iram Rubab</h3>
                    <p className="mt-1.25 text-[0.88rem] text-[#5b7186]">UIIT, PMAS-Arid Agriculture University</p>
                    <span className="mt-3 inline-block rounded-full bg-[#e8f2fe] px-3 py-1 text-[0.75rem] font-bold text-[#0058c7]">Supervisor</span>
                </article>
                    </div>
                </div>
            </section>
        </>
    )
}
export default About;
