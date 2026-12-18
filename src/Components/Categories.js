const Categories = () =>{
    return(
        <section className="bg-[#f6f9fc] py-24 pb-21">
            <div className="mx-auto mb-11.5 max-w-[640px] text-center">
                <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(1.75rem,3.6vw,2.5rem)] font-extrabold tracking-[-0.02em] text-[#0a2540]">Issues you can report</h2>
                <p className="mt-3 text-[1.05rem] text-[#5b7186]">The everyday problems that make a city hard to live in — if you see one, CivicResolve knows which department owns it.</p>
            </div>
            <div className="mx-auto grid w-[min(1160px,100%-40px)] gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-4.5 py-7 text-center">
                    <div className="mx-auto mb-3.5 grid h-14.5 w-14.5 place-items-center rounded-full bg-[#e8f2fe]">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
                        </svg>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-bold text-[#0a2540]">Garbage</h3>
                    <p className="mt-1 text-sm text-[#5b7186]">Piles, bins, dumping</p>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-4.5 py-7 text-center">
                    <div className="mx-auto mb-3.5 grid h-14.5 w-14.5 place-items-center rounded-full bg-[#e8f2fe]">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 21 9 3M19 21 15 3M12 18v-2.5M12 12.5V10M12 7V4.5" />
                        </svg>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-bold text-[#0a2540]">Broken Road</h3>
                    <p className="mt-1 text-sm text-[#5b7186]">Potholes, cracks, damage</p>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-4.5 py-7 text-center">
                    <div className="mx-auto mb-3.5 grid h-14.5 w-14.5 place-items-center rounded-full bg-[#e8f2fe]">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 8c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 14c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 20c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2" />
                        </svg>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-bold text-[#0a2540]">Blocked Drainage</h3>
                    <p className="mt-1 text-sm text-[#5b7186]">Choked drains, flooding</p>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-4.5 py-7 text-center">
                    <div className="mx-auto mb-3.5 grid h-14.5 w-14.5 place-items-center rounded-full bg-[#e8f2fe]">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z" />
                        </svg>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-bold text-[#0a2540]">Streetlight</h3>
                    <p className="mt-1 text-sm text-[#5b7186]">Dead or flickering lights</p>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-4.5 py-7 text-center">
                    <div className="mx-auto mb-3.5 grid h-14.5 w-14.5 place-items-center rounded-full bg-[#e8f2fe]">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3s6 6.6 6 11a6 6 0 1 1-12 0c0-4.4 6-11 6-11z" />
                        </svg>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-bold text-[#0a2540]">Water Leakage</h3>
                    <p className="mt-1 text-sm text-[#5b7186]">Burst pipes, wastage</p>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-4.5 py-7 text-center">
                    <div className="mx-auto mb-3.5 grid h-14.5 w-14.5 place-items-center rounded-full bg-[#e8f2fe]">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21" />
                        </svg>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-bold text-[#0a2540]">Open Manhole</h3>
                    <p className="mt-1 text-sm text-[#5b7186]">Missing or broken covers</p>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-4.5 py-7 text-center">
                    <div className="mx-auto mb-3.5 grid h-14.5 w-14.5 place-items-center rounded-full bg-[#e8f2fe]">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 21V8l8-5 8 5v13M4 21h16M9.5 21v-6h5v6" />
                        </svg>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-bold text-[#0a2540]">Encroachment</h3>
                    <p className="mt-1 text-sm text-[#5b7186]">Footpaths and roads blocked</p>
                </article>
                <article className="rounded-2xl border border-[#e2eaf2] bg-white px-4.5 py-7 text-center">
                    <div className="mx-auto mb-3.5 grid h-14.5 w-14.5 place-items-center rounded-full bg-[#e8f2fe]">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070F3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="8" height="8" rx="2" /><circle cx="17" cy="7" r="4" /><path d="M7 21l4-7 4 7z" />
                        </svg>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-bold text-[#0a2540]">Other</h3>
                    <p className="mt-1 text-sm text-[#5b7186]">Any other civic problem</p>
                </article>
            </div>
        </section>
    )
}
export default Categories;
