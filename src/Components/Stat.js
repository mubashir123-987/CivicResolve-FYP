const Stat = () =>{
    return(
    <section className="relative z-[3] mx-auto w-[min(1160px,100%-40px)]">
      <div className="grid -translate-y-1/2 grid-cols-3 rounded-2xl border border-[#e2eaf2] bg-white shadow-[0_10px_30px_rgba(10,37,64,0.10)]">
        <div className="px-4 py-[26px] text-center">
        <b className="block font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(1.7rem,4vw,2.4rem)] font-extrabold tracking-[-0.02em] text-[#0a2540]">1,240</b>
        <span className="text-[0.95rem] font-semibold text-[#5b7186]">Reports</span>
        </div>
        <div className="border-l border-[#e2eaf2] px-4 py-[26px] text-center">
          <b className="block font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(1.7rem,4vw,2.4rem)] font-extrabold tracking-[-0.02em] text-[#0a2540]">860</b>
          <span className="text-[0.95rem] font-semibold text-[#5b7186]">Resolved</span>
        </div>
        <div className="border-l border-[#e2eaf2] px-4 py-[26px] text-center">
          <b className="block font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(1.7rem,4vw,2.4rem)] font-extrabold tracking-[-0.02em] text-[#0a2540]">12</b>
          <span className="text-[0.95rem] font-semibold text-[#5b7186]">Departments</span>
        </div>
      </div>
    </section>
    )
}
export default Stat;
