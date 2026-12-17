const Navbar = () => {
    return (
        <header className="sticky top-0 z-[60] border-b border-[#e2eaf2] bg-white/95 backdrop-blur-[10px]">
            <nav className="mx-auto flex h-[68px] w-[min(1160px,100%-40px)] items-center">
                <div className="flex shrink-0 items-center gap-2.5">
                    <span className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-[#0a2540]">
                        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
                            <path d="m9 10.2 2.1 2.1L15.4 8" />
                        </svg>
                    </span>
                    <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.22rem] font-extrabold tracking-[-0.02em] text-[#0a2540]">
                        Civic<span className="text-[#0070f3]">Resolve</span>
                    </span>
                </div>
                <div className="ml-auto">
                    <ul className="flex items-center gap-8">
                        <li><a href="#" className="text-[0.98rem] font-semibold text-[#0070f3]">Home</a></li>
                        <li><a href="#" className="text-[0.98rem] font-semibold text-[#0a2540] hover:text-[#0070f3]">About</a></li>
                        <li><a href="#" className="text-[0.98rem] font-semibold text-[#0a2540] hover:text-[#0070f3]">Login</a></li>
                        <li>
                            <button className="cursor-pointer rounded-xl bg-[#0070f3] px-6 py-[11px] text-[0.98rem] font-semibold text-white hover:bg-[#005fd1]">
                                Register
                            </button>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}
export default Navbar;
