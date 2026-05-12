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

// Generic bookings data (could be role-filtered)
const allBookings = [
  { id: "01", avatar: avatar1, name: "Ethan Blackwood", date: "18 Dec 2023", payment: "Paypal", status: "Approved", type: "guest" },
  { id: "02", avatar: avatar2, name: "Alexander Kaminski", date: "15 Dec 2023", payment: "Payoneer", status: "Pending", type: "host" },
  { id: "03", avatar: avatar3, name: "Pranoti Deshpande", date: "15 Nov 2023", payment: "Payoneer", status: "Approved", type: "guest" },
  { id: "04", avatar: avatar1, name: "Gabriel Nort", date: "10 Jul 2023", payment: "Swift", status: "Cancelled", type: "host" },
];

const statusColors: Record<string, string> = {
  Approved: "text-green-500",
  Pending: "text-yellow-500",
  Cancelled: "text-red-500",
};

// ─── Role-based Configuration ─────────────────────────────────────────────────

interface RoleConfig {
  miniStats: { label: string; value: string; color?: string; showSparkline?: boolean }[];
  bigStats: { label: string; value: string; unit?: string; change: string; note: string; trend: "up" | "down" }[];
  bookingsTitle: string;
  mainMenuItems: { id: string; label: string; icon: React.ElementType; badge?: number }[];
  listingItems: { id: string; label: string; icon: React.ElementType; hasArrow?: boolean }[];
  bannerTitle: string;
  bannerDescription: string;
  bannerButton: string;
  showSalesCard: boolean;
}

const guestConfig: RoleConfig = {
  miniStats: [
    { label: "Times Bookmarked", value: "2:45", color: "#ff5a3c" },
    { label: "Progress", value: "70%", showSparkline: false },
    { label: "Rewards Points", value: "1,250", color: "#22c55e" },
    { label: "Upcoming Trips", value: "3", color: "#3b82f6" },
  ],
  bigStats: [
    { label: "Total Spend", value: "$2,450", change: "+12.5%", note: "this month", trend: "up" },
    { label: "Saved Favorites", value: "48", change: "+4", note: "this week", trend: "up" },
    { label: "Completed Stays", value: "12", change: "", note: "lifetime", trend: "up" },
  ],
  bookingsTitle: "Your Bookings",
  mainMenuItems: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "bookings", label: "My Bookings", icon: CalendarDays },
    { id: "wishlist", label: "Wishlist", icon: Bookmark },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "message", label: "Messages", icon: MessageSquare, badge: 2 },
  ],
  listingItems: [
    { id: "browse", label: "Browse Listings", icon: List, hasArrow: true },
    { id: "reviews", label: "My Reviews", icon: Star },
    { id: "bookmarks", label: "Saved Places", icon: Bookmark },
  ],
  bannerTitle: "Become a Host",
  bannerDescription: "Turn your space into income. List your property and start earning today.",
  bannerButton: "Learn More",
  showSalesCard: false,
};

const hostConfig: RoleConfig = {
  miniStats: [
    { label: "Total Listings", value: "8", color: "#ff5a3c" },
    { label: "Occupancy Rate", value: "78%", showSparkline: false },
    { label: "Monthly Revenue", value: "$12,450", color: "#22c55e" },
    { label: "Pending Requests", value: "5", color: "#f59e0b" },
  ],
  bigStats: [
    { label: "Total Income", value: "$5,899", unit: "(USD)", change: "20.9% +18.4k", note: "this week", trend: "up" },
    { label: "Property Views", value: "780,192", change: "20% +3.5k", note: "this week", trend: "up" },
    { label: "New Bookings", value: "47", change: "9.0%", note: "decrease compared to last week", trend: "down" },
  ],
  bookingsTitle: "Recent Bookings",
  mainMenuItems: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "add-listing", label: "Add Listing", icon: Plus },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "message", label: "Messages", icon: MessageSquare, badge: 2 },
  ],
  listingItems: [
    { id: "my-listings", label: "My Listings", icon: List, hasArrow: true },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "bookings", label: "Bookings", icon: CalendarDays },
    { id: "bookmark", label: "Bookmarks", icon: Bookmark },
    { id: "analytics", label: "Analytics", icon: TrendingUp, hasArrow: true },
  ],
  bannerTitle: "Adobe Creative Cloud",
  bannerDescription: "Unlock the full creative suite — distraction-free design & layout tools.",
  bannerButton: "Start free trial",
  showSalesCard: true,
};

// ─── Sidebar ──────────────────────────────────────────────────────────────────

interface SidebarProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
  collapsed: boolean;
  onClose?: () => void;
  config: RoleConfig;
}

function Sidebar({ activeItem, setActiveItem, collapsed, onClose, config }: SidebarProps) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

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
            {config.mainMenuItems.map((item) => (
              <NavItem key={item.id} {...item} />
            ))}
          </div>
        </div>

        {/* LISTING */}
        <div>
          {!collapsed && (
            <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
              {user?.role === "guest" ? "Explore" : "Listing"}
            </p>
          )}
          <div className="space-y-0.5 px-2">
            {config.listingItems.map((item) => (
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

      {/* Monthly Sales Report card - only for hosts */}
      {!collapsed && config.showSalesCard && (
        <div className="mx-3 mb-4 rounded-2xl bg-gradient-to-b from-orange-50 to-orange-100/50 border border-orange-100 p-4 relative shrink-0">
          <button
            onClick={() => {}}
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
            alt={user?.name || ""}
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
  showSparkline = true,
}: {
  label: string;
  value: string;
  color?: string;
  children?: React.ReactNode;
  showSparkline?: boolean;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between gap-4 flex-1 min-w-[160px]">
      <div>
        <p className="text-xs text-gray-500 mb-1">{label}</p>
        <p className="text-xl font-bold text-[#191e25]">{value}</p>
      </div>
      <div className="shrink-0">
        {children || (showSparkline ? <Sparkline color={color} /> : null)}
      </div>
    </div>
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

  const { user } = useAuth();
  const role = user?.role || "guest";
  const config = role === "host" ? hostConfig : guestConfig;

  // Filter bookings based on role: guests see their bookings, hosts see property bookings
  const filteredBookings = allBookings.filter((b) => {
    if (role === "guest") {
      // Guests see bookings where they are the guest (type: guest or all if not specified)
      return b.type === "guest" || b.type === undefined;
    } else {
      // Hosts see bookings for their properties (type: host)
      return b.type === "host" || b.type === undefined;
    }
  }).filter(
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
          config={config}
        />
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex shrink-0 shadow-sm">
        <Sidebar
          activeItem={activeItem}
          setActiveItem={setActiveItem}
          collapsed={sidebarCollapsed}
          config={config}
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
                  <h3 className="text-white font-semibold text-lg leading-tight">{config.bannerTitle}</h3>
                  <p className="text-white/75 text-sm mt-0.5 max-w-xs leading-snug">
                    {config.bannerDescription}
                  </p>
                  <button className="mt-3 bg-white text-gray-800 text-sm font-medium px-5 py-2 rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
                    {config.bannerButton}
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
            {config.miniStats.map((stat, i) => (
              stat.showSparkline === false ? (
                <MiniStatCard key={i} label={stat.label} value={stat.value} color={stat.color} showSparkline={false} />
              ) : (
                <MiniStatCard key={i} label={stat.label} value={stat.value} color={stat.color} />
              )
            ))}
          </div>

          {/* ── Big Stat Cards ── */}
          <div className="flex flex-wrap gap-4">
            {config.bigStats.map((stat, i) => (
              <BigStatCard
                key={i}
                label={stat.label}
                value={stat.value}
                unit={stat.unit}
                change={stat.change}
                note={stat.note}
                trend={stat.trend}
              />
            ))}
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

          {/* ── Recent Bookings / Activity ── */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-1 h-5 bg-[#ff5a3c] rounded-full" />
              <h3 className="text-base font-semibold text-[#191e25]">{config.bookingsTitle}</h3>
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
