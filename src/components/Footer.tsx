export default function Footer() {
  return (
    <footer className="bg-[#0E0E0E] border-t border-white/5 py-12 mt-auto">
      <div className="max-w-[1440px] mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-lg font-bold text-white tracking-widest italic font-headline">
          TARGO <span className="text-primary">KINETIC</span>
        </div>
        <div className="flex gap-12">
          <div className="space-y-4">
            <p className="font-headline text-[10px] uppercase tracking-widest font-bold text-primary">Platform</p>
            <ul className="space-y-2">
              <li><a className="text-slate-500 hover:text-[#EE3F2C] transition-colors text-[10px] uppercase tracking-widest" href="#">API Access</a></li>
              <li><a className="text-slate-500 hover:text-[#EE3F2C] transition-colors text-[10px] uppercase tracking-widest" href="#">Telemetry Dev</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <p className="font-headline text-[10px] uppercase tracking-widest font-bold text-primary">Legal</p>
            <ul className="space-y-2">
              <li><a className="text-slate-500 hover:text-[#EE3F2C] transition-colors text-[10px] uppercase tracking-widest" href="#">Privacy</a></li>
              <li><a className="text-slate-500 hover:text-[#EE3F2C] transition-colors text-[10px] uppercase tracking-widest" href="#">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="text-right flex flex-col items-center md:items-end">
          <p className="font-headline text-[10px] uppercase tracking-widest font-medium text-slate-500">
            © 2024 TARGO KINETIC. DATA POWERED BY TELEMETRY PIT WALL.
          </p>
          <div className="flex gap-4 mt-4">
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors">share</span>
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors">settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
