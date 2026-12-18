const Footer = () =>{
    return(
        <footer className="bg-[#0a2540] leading-[1.45] text-[#c9dcef]">
            <div className="mx-auto w-[min(1160px,100%-40px)]">
                <div className="flex flex-col items-start justify-between gap-x-12 gap-y-6 pt-7 pb-5.5 md:flex-row">
                    <div>
                        <div className="mb-1.75 flex items-center gap-2.25">
                            <span className="grid h-9.5 w-9.5 place-items-center rounded-[11px] bg-white/10">
                                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                    <path d="m9 10 2 2 4-4" />
                                </svg>
                            </span>
                            <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.06rem] font-extrabold text-white">Civic<span className="text-[#5ea9f8]">Resolve</span></span>
                        </div>
                        <p className="max-w-[420px] text-[0.95rem]">Report civic problems in Rawalpindi and track them until they are fixed.</p>
                    </div>
                    <div>
                        <h4 className="mb-2 font-['Plus_Jakarta_Sans',sans-serif] font-bold text-white">Contact</h4>
                        <ul className="list-none text-[0.95rem]">
                            <li><a href="mailto:support@civicresolve.pk" className="hover:text-white">support@civicresolve.pk</a></li>
                            <li>Rawalpindi, Pakistan</li>
                        </ul>
                        <div className="mt-3 flex flex-wrap gap-2">
                            <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-white/20">
                                <svg width="19" height="19" viewBox="0 0 24 24" fill="#fff"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z" /></svg>
                            </a>
                            <a href="#" aria-label="X" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-white/20">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><path d="M17.8 3h3l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21h-3l7.2-8.2L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.1h1.7L7.4 4.8H5.6l11.1 14.3z" /></svg>
                            </a>
                            <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-white/20">
                                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="#fff" stroke="none" /></svg>
                            </a>
                            <a href="#" aria-label="YouTube" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-white/20">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M22 8.2a2.8 2.8 0 0 0-2-2C18.3 5.8 12 5.8 12 5.8s-6.3 0-8 .4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1.6 12 29 29 0 0 0 2 15.8a2.8 2.8 0 0 0 2 2c1.7.4 8 .4 8 .4s6.3 0 8-.4a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .4-3.8 29 29 0 0 0-.4-3.8zM9.8 15.3V8.7L15.7 12l-5.9 3.3z" /></svg>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-0.5 border-t border-white/15 py-3 pb-3.5 text-center text-[0.76rem] text-[#9fb8d2]">
                    <span>© 2026 CivicResolve. All rights reserved.</span>
                    <span>Final Year Project — UIIT, PMAS-Arid Agriculture University, Rawalpindi</span>
                </div>
            </div>
        </footer>
    )
}
export default Footer;
