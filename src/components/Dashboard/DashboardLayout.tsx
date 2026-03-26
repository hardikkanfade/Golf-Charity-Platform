import { ShieldCheck, Heart, LayoutDashboard, History, Settings, LogOut, Medal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { label: "Overview", icon: <LayoutDashboard size={20} />, href: "/dashboard" },
    { label: "My Charity", icon: <Heart size={20} />, href: "/dashboard/charity" },
    { label: "Draw History", icon: <History size={20} />, href: "/dashboard/history" },
    { label: "Admin Panel", icon: <Medal size={20} />, href: "/admin", adminOnly: true },
    { label: "Settings", icon: <Settings size={20} />, href: "/dashboard/settings" },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-[#0a0a0a] border-r border-white border-opacity-5 p-10 flex flex-col relative z-50">
        <div className="mb-14">
          <Link href="/" className="text-2xl font-black tracking-tighter">
            DH.<span className="text-accent underline decoration-accent underline-offset-4">GOLF</span>
          </Link>
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          {menuItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 font-bold text-sm ${pathname === item.href ? 'bg-white bg-opacity-5 text-accent shadow-inner' : 'opacity-40 hover:opacity-100 hover:bg-white hover:bg-opacity-5'}`}
            >
              <div className={pathname === item.href ? "text-accent" : "opacity-60"}>{item.icon}</div>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="pt-8 border-t border-white border-opacity-5">
          <Link href="/login" className="flex items-center gap-4 p-4 rounded-xl opacity-40 hover:opacity-100 hover:bg-red-500 hover:bg-opacity-5 hover:text-red-500 transition-all font-bold text-sm">
            <LogOut size={20} /> Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-background px-14 py-12 relative">
        {/* Subtle Background Decorations */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary rounded-full blur-[120px] opacity-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent rounded-full blur-[100px] opacity-5 pointer-events-none" />

        <header className="flex justify-between items-center mb-12 relative z-10">
          <div>
            <h2 className="text-3xl font-black tracking-tight">
              {pathname === "/admin" ? "Admin Command Centre" : "Player Dashboard"}
            </h2>
            <p className="text-sm opacity-50 font-bold uppercase tracking-widest mt-1">Digital Heroes Membership</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="glass px-4 py-2 border-accent border-opacity-30 flex items-center gap-2">
              <ShieldCheck size={16} className="text-accent" />
              <span className="text-[10px] font-black text-accent tracking-widest">ACTIVE ELITE</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-black border border-white border-opacity-10 text-accent">HK</div>
          </div>
        </header>

        <section className="relative z-10">
          {children}
        </section>
      </main>
    </div>
  );
}
