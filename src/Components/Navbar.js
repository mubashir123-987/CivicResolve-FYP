import { useState } from "react";
import { Link, NavLink } from "react-router";


const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <header className="sticky top-0 z-60 border-b border-[#e2eaf2] bg-white/95 backdrop-blur-[10px]">
            <nav className="mx-auto flex h-17 w-[min(1160px,100%-40px)] items-center">
                <div className="flex shrink-0 items-center gap-2.5">
                    <span className="grid h-9.5 w-9.5 place-items-center rounded-[11px] bg-[#0a2540]">
                      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <path d="m9 10 2 2 4-4" />
</svg>
                    </span>
                    <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.22rem] font-extrabold tracking-[-0.02em] text-[#0a2540]">
                        Civic<span className="text-[#0070f3]">Resolve</span>
                    </span>
                </div>
                <div className="ml-auto hidden md:block">
                    <ul className="flex items-center gap-8">
                        <li><NavLink to="/" className={({ isActive }) => `text-[0.98rem] font-semibold ${isActive ? "text-[#0070f3]" : "text-[#0a2540] hover:text-[#0070f3]"}`}>Home</NavLink></li>
                        <li><NavLink to="/about" className={({ isActive }) => `text-[0.98rem] font-semibold ${isActive ? "text-[#0070f3]" : "text-[#0a2540] hover:text-[#0070f3]"}`}>About</NavLink></li>
                        <li><a href="#" className="text-[0.98rem] font-semibold text-[#0a2540] hover:text-[#0070f3]">Login</a></li>
                        <li>
                            <button className="cursor-pointer rounded-xl bg-[#0070f3] px-6 py-2.75 text-[0.98rem] font-semibold text-white hover:bg-[#005fd1]">
                                Register
                            </button>
                        </li>
                    </ul>
                </div>
                <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu" aria-expanded={menuOpen} className="ml-auto grid h-10.5 w-10.5 cursor-pointer place-items-center rounded-[11px] border border-[#e2eaf2] bg-white md:hidden">
                    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#0a2540" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                </button>
            </nav>
            {menuOpen && (
                <div className="border-t border-[#e2eaf2] bg-white px-5 py-4 md:hidden">
                    <ul className="flex flex-col gap-1">
                        <li><NavLink to="/" onClick={() => setMenuOpen(false)} className={({ isActive }) => `block rounded-lg px-3 py-2.5 font-semibold ${isActive ? "text-[#0070f3]" : "text-[#0a2540] hover:bg-[#f6f9fc]"}`}>Home</NavLink></li>
                        <li><NavLink to="/about" onClick={() => setMenuOpen(false)} className={({ isActive }) => `block rounded-lg px-3 py-2.5 font-semibold ${isActive ? "text-[#0070f3]" : "text-[#0a2540] hover:bg-[#f6f9fc]"}`}>About</NavLink></li>
                        <li><a href="#" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 font-semibold text-[#0a2540] hover:bg-[#f6f9fc]">Login</a></li>
                        <li>
                            <button onClick={() => setMenuOpen(false)} className="mt-2 w-full cursor-pointer rounded-xl bg-[#0070f3] px-6 py-3 font-semibold text-white hover:bg-[#005fd1]">Register</button>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    )
}
export default Navbar;
