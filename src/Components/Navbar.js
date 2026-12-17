import logo from "url:../assets/logo.svg";

const Navbar = () => {
    return (
        <header className="sticky top-0 z-60 border-b border-[#e2eaf2] bg-white/95 backdrop-blur-[10px]">
            <nav className="mx-auto flex h-17 w-[min(1160px,100%-40px)] items-center">
                <div className="flex shrink-0 items-center gap-2.5">
                    <span className="grid h-9.5 w-9.5 place-items-center rounded-[11px] bg-[#0a2540]">
                      <img src={logo.svg} alt="CivicResolve logo" width="21" height="21" />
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
                            <button className="cursor-pointer rounded-xl bg-[#0070f3] px-6 py-2.75 text-[0.98rem] font-semibold text-white hover:bg-[#005fd1]">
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
