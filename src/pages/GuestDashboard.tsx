import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Plus,
  Wallet,
  MessageSquare,
  List,
  Star,
  CalendarDays,
  Bookmark,
  ChevronRight,
  User,
  Settings,
  HelpCircle,
  LogOut,
  Search,
  Bell,
  Sun,
  Moon,
  Maximize2,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  BarChart2,
  X,
  Menu,
  MapPin,
  Eye,
  ChevronLeft,
  Expand,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { useAuth } from "../context/useAuth";
import { avatar1, avatar2, avatar3 } from "../assets/images";

// Banner background - gradient fallback
const imgBannerBg = "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&h=400&fit=crop";
// Adobe Photoshop logo placeholder
const imgPhotoshop = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Adobe_Photoshop_CC_icon.svg/200px-Adobe_Photoshop_CC_icon.svg.png";
// Predictive/analytics image placeholder
const imgPredictive = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop";
// Sales person image placeholder
const imgSalesPerson = "https://images.unsplash.com/photo-1552581234-26160f608093?w=200&h=200&fit=crop";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const statsChartData = [
  { x: "1", v: 280 },
  { x: "2", v: 420 },
  { x: "3", v: 360 },
  { x: "4", v: 510 },
  { x: "5", v: 620 },
  { x: "6", v: 560 },
  { x: "7", v: 750 },
  { x: "8", v: 980 },
  { x: "9", v: 610 },
  { x: "10", v: 490 },
  { x: "11", v: 370 },
  { x: "12", v: 310 },
  { x: "13", v: 260 },
];

const sparklineData = [
  { v: 30 }, { v: 45 }, { v: 38 }, { v: 55 }, { v: 42 }, { v: 60 }, { v: 52 },
];

const bookings = [
  { id: "01", avatar: avatar1, name: "Ethan Blackwood", date: "18 Dec 2023", payment: "Paypal", status: "Approved" },
  { id: "02", avatar: avatar2, name: "Alexander Kaminski", date: "15 Dec 2023", payment: "Payoneer", status: "Pending" },
  { id: "03", avatar: avatar3, name: "Pranoti Deshpande", date: "15 Nov 2023", payment: "Payoneer", status: "Approved" },
  { id: "03", avatar: avatar3, name: "Pranoti Deshpande", date: "15 Nov 2023", payment: "Payoneer", status: "Approved" },
  { id: "04", avatar: avatar1, name: "Gabriel Nort", date: "10 Jul 2023", payment: "Swift", status: "Cancelled" },
];

const statusColors: Record<string, string> = {
  Approved: "text-green-500",
  Pending: "text-yellow-500",
  Cancelled: "text-red-500",
};

// ─── Sidebar ──────────────────────────────────────────────────────────────────

interface SidebarProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
  collapsed: boolean;
  onClose?: () => void;
}

function Sidebar({ activeItem, setActiveItem, collapsed, onClose }: SidebarProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [showSalesCard, setShowSalesCard] = useState(true);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const mainMenuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "add-listing", label: "Add listing", icon: Plus },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "message", label: "Message", icon: MessageSquare, badge: 2 },
  ];

  const listingItems = [
    { id: "my-listing", label: "My Listing", icon: List, hasArrow: true },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "bookings", label: "Bookings", icon: CalendarDays },
    { id: "bookmark", label: "Bookmark", icon: Bookmark },
    { id: "multi-level", label: "Multi Level Menu", icon: Menu, hasArrow: true },
  ];

  const accountItems = [
    { id: "edit-profile", label: "Edit Profile", icon: User },
    { id: "setting", label: "Setting", icon: Settings },
    { id: "support", label: "Support", icon: HelpCircle },
  ];

  const NavItem = ({
    id,
    label,
    icon: Icon,
    badge,
    hasArrow,
  }: {
    id: string;
    label: string;
    icon: React.ElementType;
    badge?: number;
    hasArrow?: boolean;
  }) => {
    const isActive = activeItem === id;
    return (
      <button
        onClick={() => setActiveItem(id)}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left group ${
          isActive
            ? "bg-[#ff5a3c]/10 text-[#ff5a3c]"
            : "text-gray-600 hover:bg-gray-100 hover:text-[#191e25]"
        }`}
      >
        <Icon size={18} className={isActive ? "text-[#ff5a3c]" : "text-gray-500 group-hover:text-[#191e25]"} />
        {!collapsed && (
          <>
            <span className="flex-1 text-sm font-medium truncate">{label}</span>
            {badge ? (
              <span className="bg-[#ff5a3c] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {badge}
              </span>
            ) : null}
            {hasArrow && <ChevronRight size={14} className="text-gray-400" />}
          </>
        )}
      </button>
    );
  };

  return (
    <div
      className={`flex flex-col bg-white border-r border-gray-100 h-full transition-all duration-300 overflow-hidden ${
        collapsed ? "w-[64px]" : "w-[220px]"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-5 border-b border-gray-100 shrink-0">
        <div className="w-8 h-8 bg-[#ff5a3c] rounded-full flex items-center justify-center shrink-0">
          <MapPin size={15} className="text-white" />
        </div>
        {!collapsed && (
          <span className="text-[#191e25] text-xl font-bold tracking-tight">
            List<span className="text-[#ff5a3c] italic">On</span>
          </span>
        )}
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto text-gray-400 hover:text-gray-600 lg:hidden"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Scrollable nav */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 space-y-5">
        {/* MAIN MENU */}
        <div>
          {!collapsed && (
            <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
              Main Menu
            </p>
          )}
          <div className="space-y-0.5 px-2">
            {mainMenuItems.map((item) => (
              <NavItem key={item.id} {...item} />
            ))}
          </div>
        </div>

        {/* LISTING */}
        <div>
          {!collapsed && (
            <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
              Listing
            </p>
          )}
          <div className="space-y-0.5 px-2">
            {listingItems.map((item) => (
              <NavItem key={item.id} {...item} />
            ))}
          </div>
        </div>

        {/* ACCOUNT */}
        <div>
          {!collapsed && (
            <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
              Account
            </p>
          )}
          <div className="space-y-0.5 px-2">
            {accountItems.map((item) => (
              <NavItem key={item.id} {...item} />
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-gray-600 hover:bg-red-50 hover:text-red-500 text-left group"
            >
              <LogOut size={18} className="text-gray-500 group-hover:text-red-500" />
              {!collapsed && <span className="text-sm font-medium">Logout</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Monthly Sales Report card */}
      {!collapsed && showSalesCard && (
        <div className="mx-3 mb-4 rounded-2xl bg-gradient-to-b from-orange-50 to-orange-100/50 border border-orange-100 p-4 relative shrink-0">
          <button
            onClick={() => setShowSalesCard(false)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          >
            <X size={14} />
          </button>
          <div className="flex justify-center mb-2">
            <img src={imgSalesPerson} alt="" className="h-16 object-contain" />
          </div>
          <p className="text-sm font-semibold text-[#191e25] text-center mb-1">
            Monthly Sales Report
          </p>
          <p className="text-xs text-gray-500 text-center mb-3">
            Your monthly sales report is ready for download!
          </p>
          <button className="w-full bg-[#ff5a3c] hover:bg-[#e04e33] text-white text-xs font-semibold py-2 rounded-lg transition-colors">
            Purchase
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Dashboard Top Bar ────────────────────────────────────────────────────────

function DashboardTopBar({
  onToggleSidebar,
  darkMode,
  toggleDarkMode,
}: {
  onToggleSidebar: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}) {
  const { user } = useAuth();

  return (
    <header className="h-[60px] bg-white border-b border-gray-100 flex items-center gap-4 px-4 md:px-6 shrink-0">
      {/* Sidebar toggle */}
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-xs relative hidden sm:block">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search (Ctrl+/)"
          className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#ff5a3c]/20 focus:border-[#ff5a3c] transition-all"
        />
      </div>

      {/* Nav links — hidden on smaller screens */}
      <nav className="hidden xl:flex items-center gap-1 ml-2">
        {["Home", "Dashboard", "Listing", "Explore", "Template"].map((item) => (
          <button
            key={item}
            className="flex items-center gap-0.5 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-100 hover:text-[#191e25] transition-colors font-medium"
          >
            {item}
            {["Dashboard", "Listing", "Template"].includes(item) && (
              <ChevronDown size={13} className="text-gray-400" />
            )}
          </button>
        ))}
      </nav>

      {/* Right actions */}
      <div className="ml-auto flex items-center gap-2">
        <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors hidden md:flex">
          <Maximize2 size={17} />
        </button>
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors hidden md:flex"
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors relative">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff5a3c] rounded-full" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-gray-100 ml-1">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-[#ff5a3c]/20"
          />
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-[#191e25] leading-tight">{user?.name}</p>
            <p className="text-[10px] text-gray-400 leading-tight truncate max-w-[120px]">{user?.email}</p>
          </div>
          <ChevronDown size={14} className="text-gray-400 hidden md:block" />
        </div>
      </div>
    </header>
  );
}

// ─── Mini Sparkline ───────────────────────────────────────────────────────────

function Sparkline({ color = "#ff5a3c" }: { color?: string }) {
  return (
    <ResponsiveContainer width={80} height={40}>
      <LineChart data={sparklineData}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

// ─── Stat Card (mini) ─────────────────────────────────────────────────────────

function MiniStatCard({
  label,
  value,
  color = "#ff5a3c",
  children,
}: {
  label: string;
  value: string;
  color?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between gap-4 flex-1 min-w-[160px]">
      <div>
        <p className="text-xs text-gray-500 mb-1">{label}</p>
        <p className="text-xl font-bold text-[#191e25]">{value}</p>
      </div>
      <div className="shrink-0">{children || <Sparkline color={color} />}</div>
    </div>
  );
}

// ─── Progress Ring ────────────────────────────────────────────────────────────

function ProgressRing({ pct }: { pct: number }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width="50" height="50" className="-rotate-90">
      <circle cx="25" cy="25" r={r} fill="none" stroke="#f3f4f6" strokeWidth="4" />
      <circle
        cx="25"
        cy="25"
        r={r}
        fill="none"
        stroke="#ff5a3c"
        strokeWidth="4"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  );
}

// ─── Big Stat Card ────────────────────────────────────────────────────────────

function BigStatCard({
  label,
  value,
  unit,
  change,
  note,
  trend,
}: {
  label: string;
  value: string;
  unit?: string;
  change: string;
  note: string;
  trend: "up" | "down";
}) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex-1 min-w-[200px]">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        {trend === "up" ? (
          <TrendingUp size={18} className="text-green-500" />
        ) : (
          <TrendingDown size={18} className="text-red-500" />
        )}
      </div>
      <div className="flex items-end gap-1.5 mb-2">
        <span className="text-2xl font-bold text-[#191e25]">{value}</span>
        {unit && <span className="text-xs text-gray-400 mb-1">{unit}</span>}
      </div>
      <p className="text-xs text-gray-500">
        <span className={trend === "up" ? "text-green-500 font-semibold" : "text-red-500 font-semibold"}>
          {change}
        </span>{" "}
        {note}
      </p>
    </div>
  );
}

// ─── Main Dashboard Page ──────────────────────────────────────────────────────

export function DashboardPage() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showEntries, setShowEntries] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBookings = bookings.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.payment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="flex h-screen overflow-hidden bg-[#f8f9fc]"
      style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}
    >
      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <div
        className={`fixed top-0 left-0 h-full z-50 lg:hidden transition-transform duration-300 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          activeItem={activeItem}
          setActiveItem={(item) => {
            setActiveItem(item);
            setMobileSidebarOpen(false);
          }}
          collapsed={false}
          onClose={() => setMobileSidebarOpen(false)}
        />
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex shrink-0 shadow-sm">
        <Sidebar
          activeItem={activeItem}
          setActiveItem={setActiveItem}
          collapsed={sidebarCollapsed}
        />
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top Bar */}
        <DashboardTopBar
          onToggleSidebar={() => {
            if (window.innerWidth < 1024) {
              setMobileSidebarOpen(!mobileSidebarOpen);
            } else {
              setSidebarCollapsed(!sidebarCollapsed);
            }
          }}
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode(!darkMode)}
        />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">

          {/* ── Promo Banner ── */}
          <div
            className="relative rounded-2xl overflow-hidden min-h-[140px] flex items-center"
            style={{ background: "linear-gradient(135deg, #ff5a3c 0%, #ff8c42 100%)" }}
          >
            {/* BG image */}
            <img
              src={imgBannerBg}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
            />
            <div className="relative z-10 flex items-center justify-between w-full px-6 md:px-8 py-6">
              <div className="flex items-center gap-4">
                <img
                  src={imgPhotoshop}
                  alt="Adobe Photoshop"
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <h3 className="text-white font-semibold text-lg leading-tight">Adobe Photoshop</h3>
                  <p className="text-white/75 text-sm mt-0.5 max-w-xs leading-snug">
                    Unlock the full creative suite — distraction-free design & layout tools.
                  </p>
                  <button className="mt-3 bg-white text-gray-800 text-sm font-medium px-5 py-2 rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
                    Start free trial
                  </button>
                </div>
              </div>
              <img
                src={imgPredictive}
                alt=""
                className="hidden md:block h-28 object-contain shrink-0 drop-shadow-xl"
              />
            </div>
          </div>

          {/* ── Mini Stat Cards ── */}
          <div className="flex flex-wrap gap-4">
            <MiniStatCard label="Times Bookmarked" value="2:45" color="#ff5a3c" />
            <MiniStatCard label="Progress" value="70%">
              <ProgressRing pct={70} />
            </MiniStatCard>
            <MiniStatCard label="Revenue" value="$100" color="#22c55e">
              <Sparkline color="#22c55e" />
            </MiniStatCard>
            <MiniStatCard label="Time Spent" value="2:45" color="#ff5a3c" />
          </div>

          {/* ── Big Stat Cards ── */}
          <div className="flex flex-wrap gap-4">
            <BigStatCard
              label="Total Income"
              value="$5,899"
              unit="(USD)"
              change="20.9% +18.4k"
              note="this week"
              trend="up"
            />
            <BigStatCard
              label="Visitors"
              value="780,192"
              change="20% +3.5k"
              note="this week"
              trend="up"
            />
            <BigStatCard
              label="Total Orders"
              value="796,542"
              change="9.0%"
              note="decrease compared to last week"
              trend="down"
            />
          </div>

          {/* ── Statistics Chart ── */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-1 h-5 bg-[#ff5a3c] rounded-full" />
                <h3 className="text-base font-semibold text-[#191e25]">Statistics</h3>
              </div>
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <Expand size={16} />
              </button>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={statsChartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradientOrange" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff5a3c" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#ff5a3c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis
                  dataKey="x"
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#191e25",
                    border: "none",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#fff",
                  }}
                  cursor={{ stroke: "#ff5a3c", strokeWidth: 1, strokeDasharray: "4 4" }}
                />
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="#ff5a3c"
                  strokeWidth={2.5}
                  fill="url(#gradientOrange)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* ── Recent Bookings ── */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-1 h-5 bg-[#ff5a3c] rounded-full" />
              <h3 className="text-base font-semibold text-[#191e25]">Recent Booking</h3>
            </div>

            {/* Table controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Show</span>
                <select
                  value={showEntries}
                  onChange={(e) => setShowEntries(Number(e.target.value))}
                  className="border border-gray-200 rounded-lg px-2 py-1 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#ff5a3c]/20"
                >
                  {[5, 10, 25, 50].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <span>entries</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Search:</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 w-40 focus:outline-none focus:ring-2 focus:ring-[#ff5a3c]/20 focus:border-[#ff5a3c] transition-all"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    {["SL", "LOGO", "NAME", "BOOKING DATE", "PAYMENT TYPE", "STATUS", "VIEW BOOKING"].map(
                      (col) => (
                        <th
                          key={col}
                          className="text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider pb-3 pr-4 whitespace-nowrap"
                        >
                          <div className="flex items-center gap-1">
                            {col}
                            {col !== "VIEW BOOKING" && col !== "LOGO" && (
                              <BarChart2 size={11} className="text-gray-300" />
                            )}
                          </div>
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.slice(0, showEntries).map((booking, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-3.5 pr-4 text-gray-500 font-medium">{booking.id}</td>
                      <td className="py-3.5 pr-4">
                        <img
                          src={booking.avatar}
                          alt={booking.name}
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-100"
                        />
                      </td>
                      <td className="py-3.5 pr-4 font-medium text-[#191e25] whitespace-nowrap">
                        {booking.name}
                      </td>
                      <td className="py-3.5 pr-4 text-gray-500 whitespace-nowrap">{booking.date}</td>
                      <td className="py-3.5 pr-4 text-gray-500">{booking.payment}</td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`flex items-center gap-1.5 font-semibold ${
                            statusColors[booking.status] || "text-gray-500"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <button className="flex items-center gap-1.5 bg-[#ff5a3c] hover:bg-[#e04e33] text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                          <Eye size={13} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                Showing 1 to {Math.min(showEntries, filteredBookings.length)} of{" "}
                {filteredBookings.length} entries
              </p>
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#ff5a3c] hover:text-[#ff5a3c] transition-colors">
                  <ChevronLeft size={14} />
                </button>
                <button className="w-7 h-7 rounded-lg bg-[#ff5a3c] text-white text-xs font-bold flex items-center justify-center">
                  1
                </button>
                <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#ff5a3c] hover:text-[#ff5a3c] transition-colors">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 py-2 px-1 text-xs text-gray-400">
            <span>© 2022 ListOn · All Rights Reserved</span>
            <span>
              Developed by:{" "}
              <span className="text-[#ff5a3c] font-semibold">ListOn</span>
            </span>
          </div>
        </main>
      </div>
    </div>
  );
}
