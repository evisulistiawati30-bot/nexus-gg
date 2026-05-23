import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');

  :root {
    --neon-pink: #FF2D8A;
    --neon-cyan: #00F5FF;
    --neon-green: #39FF14;
    --neon-yellow: #FFE600;
    --neon-orange: #FF6B00;
    --purple: #7B2FFF;
    --deep: #050510;
    --surface: rgba(255,255,255,0.04);
    --border: rgba(255,255,255,0.07);
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  .dashboard {
    display: flex;
    min-height: 100vh;
    background: var(--deep);
    font-family: 'Rajdhani', sans-serif;
    color: white;
  }

  .sidebar {
    width: 240px;
    background: rgba(255,255,255,0.02);
    border-right: 1px solid var(--border);
    padding: 28px 0;
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0; left: 0; bottom: 0;
    z-index: 50;
  }

  .sidebar-logo {
    font-family: 'Orbitron', sans-serif;
    font-size: 20px; font-weight: 900;
    background: linear-gradient(90deg, var(--neon-cyan), var(--neon-pink));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    padding: 0 24px 28px;
    border-bottom: 1px solid var(--border);
    letter-spacing: 2px;
  }

  .sidebar-section {
    padding: 20px 16px 8px;
    font-size: 10px; letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.25);
  }

  .nav-item {
    display: flex; align-items: center; gap: 12px;
    padding: 11px 24px;
    cursor: pointer;
    transition: all 0.2s;
    color: rgba(255,255,255,0.45);
    font-size: 14px; font-weight: 600;
    letter-spacing: 0.5px;
    border-left: 3px solid transparent;
  }

  .nav-item:hover { color: white; background: rgba(255,255,255,0.04); border-left-color: rgba(255,255,255,0.2); }
  .nav-item.active { color: white; background: rgba(0,245,255,0.06); border-left-color: var(--neon-cyan); }
  .nav-icon { font-size: 18px; width: 20px; text-align: center; }

  .nav-badge {
    margin-left: auto;
    background: var(--neon-pink);
    color: white; font-size: 10px; font-weight: 700;
    padding: 2px 7px; border-radius: 20px;
  }

  .sidebar-footer {
    margin-top: auto;
    padding: 20px 16px;
    border-top: 1px solid var(--border);
  }

  .wallet-card {
    background: linear-gradient(135deg, rgba(123,47,255,0.2), rgba(0,245,255,0.1));
    border: 1px solid rgba(0,245,255,0.2);
    border-radius: 14px; padding: 14px;
  }

  .wallet-label { font-size: 10px; color: rgba(255,255,255,0.4); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 6px; }
  .wallet-addr { font-family: 'Orbitron', sans-serif; font-size: 11px; color: var(--neon-cyan); letter-spacing: 1px; }
  .wallet-bal { font-family: 'Orbitron', sans-serif; font-size: 20px; font-weight: 900; color: white; margin-top: 8px; }
  .wallet-bal span { color: var(--neon-green); font-size: 13px; margin-left: 6px; }

  .main { margin-left: 240px; flex: 1; padding: 32px; overflow-x: hidden; }

  .topbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 32px; }

  .topbar-title { font-family: 'Orbitron', sans-serif; font-size: 22px; font-weight: 900; color: white; }
  .topbar-title span { background: linear-gradient(90deg, var(--neon-cyan), var(--neon-pink)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

  .topbar-right { display: flex; align-items: center; gap: 16px; }

  .topbar-search {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 9px 16px;
    color: white; font-family: 'Rajdhani', sans-serif;
    font-size: 14px; outline: none; width: 220px;
  }
  .topbar-search::placeholder { color: rgba(255,255,255,0.25); }
  .topbar-search:focus { border-color: rgba(0,245,255,0.3); }

  .notif-btn {
    width: 40px; height: 40px; border-radius: 10px;
    background: var(--surface); border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; cursor: pointer; position: relative; transition: all 0.2s;
  }
  .notif-btn:hover { border-color: var(--neon-cyan); }
  .notif-dot { position: absolute; top: 8px; right: 8px; width: 7px; height: 7px; border-radius: 50%; background: var(--neon-pink); }

  .avatar {
    width: 40px; height: 40px; border-radius: 10px;
    background: linear-gradient(135deg, var(--purple), var(--neon-pink));
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; cursor: pointer; border: 2px solid rgba(0,245,255,0.3);
  }

  .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 28px; }

  .stat-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 18px; padding: 22px; position: relative; overflow: hidden; transition: all 0.3s;
  }
  .stat-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--accent); }
  .stat-card:hover { transform: translateY(-4px); border-color: rgba(255,255,255,0.12); }
  .stat-card-icon { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 16px; background: var(--icon-bg); }
  .stat-card-label { font-size: 11px; color: rgba(255,255,255,0.35); letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 6px; }
  .stat-card-value { font-family: 'Orbitron', sans-serif; font-size: 26px; font-weight: 900; color: white; margin-bottom: 8px; }
  .stat-card-change { font-size: 12px; font-weight: 600; }
  .up { color: var(--neon-green); }
  .down { color: var(--neon-pink); }

  .mid-row { display: grid; grid-template-columns: 1fr 360px; gap: 20px; margin-bottom: 28px; }

  .card { background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 24px; }
  .card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
  .card-title { font-family: 'Orbitron', sans-serif; font-size: 15px; font-weight: 700; color: white; }
  .card-badge { font-size: 11px; padding: 4px 12px; border-radius: 20px; font-weight: 600; letter-spacing: 1px; }

  .chart-area {
    height: 200px; display: flex; align-items: flex-end; gap: 10px;
    padding-top: 20px; position: relative;
  }
  .chart-area::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    background: repeating-linear-gradient(to bottom, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 50px);
  }
  .bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; position: relative; z-index: 1; }
  .bar { width: 100%; border-radius: 6px 6px 0 0; position: relative; cursor: pointer; transition: opacity 0.2s; }
  .bar:hover { opacity: 0.85; }
  .bar-label { font-size: 10px; color: rgba(255,255,255,0.3); letter-spacing: 0.5px; }
  .chart-legend { display: flex; gap: 20px; margin-top: 16px; }
  .legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; color: rgba(255,255,255,0.45); }
  .legend-dot { width: 8px; height: 8px; border-radius: 50%; }

  .activity-list { display: flex; flex-direction: column; gap: 14px; }
  .activity-item { display: flex; align-items: center; gap: 14px; }
  .activity-icon { width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
  .activity-info { flex: 1; }
  .activity-name { font-size: 13px; font-weight: 600; color: white; margin-bottom: 2px; }
  .activity-time { font-size: 11px; color: rgba(255,255,255,0.3); }
  .activity-amount { font-family: 'Orbitron', sans-serif; font-size: 13px; font-weight: 700; }

  .bottom-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

  .lb-list { display: flex; flex-direction: column; gap: 10px; }
  .lb-item { display: flex; align-items: center; gap: 14px; padding: 12px 14px; border-radius: 12px; background: rgba(255,255,255,0.02); border: 1px solid transparent; transition: all 0.2s; cursor: pointer; }
  .lb-item:hover { border-color: var(--border); background: rgba(255,255,255,0.04); }
  .lb-item.me { border-color: rgba(0,245,255,0.2); background: rgba(0,245,255,0.04); }
  .lb-rank { font-family: 'Orbitron', sans-serif; font-size: 13px; font-weight: 900; width: 28px; text-align: center; }
  .lb-avatar { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
  .lb-name { flex: 1; font-size: 14px; font-weight: 600; color: white; }
  .lb-name small { display: block; font-size: 11px; color: rgba(255,255,255,0.3); font-weight: 400; }
  .lb-score { font-family: 'Orbitron', sans-serif; font-size: 13px; font-weight: 700; color: var(--neon-yellow); }

  .nft-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .nft-card { border-radius: 14px; overflow: hidden; border: 1px solid var(--border); cursor: pointer; transition: all 0.3s; }
  .nft-card:hover { transform: scale(1.04); border-color: rgba(255,255,255,0.15); }
  .nft-thumb { height: 90px; display: flex; align-items: center; justify-content: center; font-size: 36px; }
  .nft-info { padding: 10px 12px; background: rgba(255,255,255,0.03); }
  .nft-name { font-size: 12px; font-weight: 700; color: white; margin-bottom: 4px; }
  .nft-price { font-family: 'Orbitron', sans-serif; font-size: 11px; color: var(--neon-cyan); }

  .tab-row { display: flex; gap: 4px; margin-bottom: 20px; }
  .tab { padding: 7px 18px; border-radius: 8px; font-size: 12px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; border: 1px solid transparent; color: rgba(255,255,255,0.35); transition: all 0.2s; }
  .tab:hover { color: white; background: var(--surface); }
  .tab.active { color: var(--neon-cyan); border-color: rgba(0,245,255,0.3); background: rgba(0,245,255,0.06); }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
  .live-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--neon-green); animation: pulse 2s infinite; margin-right: 5px; }
`;

const chartData = [
  { label: "Mon", val: 60 }, { label: "Tue", val: 80 }, { label: "Wed", val: 50 },
  { label: "Thu", val: 90 }, { label: "Fri", val: 70 }, { label: "Sat", val: 100 }, { label: "Sun", val: 75 },
];

const activities = [
  { icon: "⚔️", bg: "rgba(255,45,138,0.12)", name: "Battle Won — CryptoLegends", time: "2 min ago", amount: "+142 $NXS", color: "var(--neon-green)" },
  { icon: "🏆", bg: "rgba(255,230,0,0.12)", name: "NFT Sold — Dragon Shield #44", time: "18 min ago", amount: "+0.8 ETH", color: "var(--neon-yellow)" },
  { icon: "🎯", bg: "rgba(0,245,255,0.12)", name: "Quest Completed", time: "1 hr ago", amount: "+80 $NXS", color: "var(--neon-cyan)" },
  { icon: "💎", bg: "rgba(123,47,255,0.12)", name: "Staking Reward", time: "3 hr ago", amount: "+55 $NXS", color: "var(--purple)" },
  { icon: "🚀", bg: "rgba(255,107,0,0.12)", name: "Ranked Up — Gold III", time: "5 hr ago", amount: "Rank Up!", color: "var(--neon-orange)" },
];

const leaderboard = [
  { rank: "01", emoji: "🦊", name: "0xFoxByte", game: "CryptoLegends", score: "98,420", color: "var(--neon-yellow)" },
  { rank: "02", emoji: "🐉", name: "DragonSlyr", game: "Dragon Realm", score: "87,210", color: "rgba(255,255,255,0.5)" },
  { rank: "03", emoji: "🚀", name: "StarGunner", game: "StarFront", score: "74,890", color: "var(--neon-orange)" },
  { rank: "04", emoji: "🎮", name: "You", game: "CryptoLegends", score: "61,340", color: "var(--neon-cyan)", me: true },
  { rank: "05", emoji: "⚡", name: "NeonRaider", game: "Dragon Realm", score: "58,200", color: "rgba(255,255,255,0.3)" },
];

const nfts = [
  { emoji: "🗡️", name: "Dragon Blade", price: "2.4 ETH", bg: "linear-gradient(135deg, #1a0030, #7B2FFF)" },
  { emoji: "🛡️", name: "Neon Shield", price: "1.1 ETH", bg: "linear-gradient(135deg, #001a3d, #0070FF)" },
  { emoji: "👑", name: "Gold Crown", price: "3.8 ETH", bg: "linear-gradient(135deg, #3d2000, #FF6B00)" },
  { emoji: "🔮", name: "Mana Orb", price: "0.9 ETH", bg: "linear-gradient(135deg, #1a003d, #FF2D8A)" },
  { emoji: "⚡", name: "Storm Ring", price: "1.6 ETH", bg: "linear-gradient(135deg, #002020, #00F5FF)" },
  { emoji: "🏹", name: "Arc Bow", price: "2.0 ETH", bg: "linear-gradient(135deg, #003d10, #39FF14)" },
];

const navItems = [
  { icon: "📊", label: "Dashboard", id: "dashboard" },
  { icon: "🎮", label: "My Games", id: "games" },
  { icon: "🏆", label: "Leaderboard", id: "leaderboard" },
  { icon: "💎", label: "NFT Vault", id: "nft", badge: "3" },
  { icon: "💰", label: "Earnings", id: "earnings" },
  { icon: "🌐", label: "Marketplace", id: "market" },
  { icon: "🗳️", label: "DAO Vote", id: "dao", badge: "1" },
  { icon: "⚙️", label: "Settings", id: "settings" },
];

export default function Dashboard() {
  const [active, setActive] = useState("dashboard");
  const [chartTab, setChartTab] = useState("week");
  const maxVal = Math.max(...chartData.map(d => d.val));

  return (
    <>
      <style>{styles}</style>
      <div className="dashboard">

        <aside className="sidebar">
          <div className="sidebar-logo">NEXUS<span style={{ color: "var(--neon-pink)" }}>.</span>GG</div>
          <div className="sidebar-section">Main Menu</div>
          {navItems.slice(0, 5).map(item => (
            <div key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => setActive(item.id)}>
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
          <div className="sidebar-section">Platform</div>
          {navItems.slice(5).map(item => (
            <div key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => setActive(item.id)}>
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
          <div className="sidebar-footer">
            <div className="wallet-card">
              <div className="wallet-label">Connected Wallet</div>
              <div className="wallet-addr">0x4a2f...9e1b</div>
              <div className="wallet-bal">4,280 <span>$NXS</span></div>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div>
              <div className="topbar-title">Good Morning, <span>Player_Evi</span> 👋</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>
                <span className="live-dot" />Season 4 — 12 days remaining
              </div>
            </div>
            <div className="topbar-right">
              <input className="topbar-search" placeholder="🔍  Search games, NFTs..." />
              <div className="notif-btn">🔔<div className="notif-dot" /></div>
              <div className="avatar">🦊</div>
            </div>
          </div>

          <div className="stats-row">
            {[
              { icon: "💰", label: "Total Earned", value: "$4,820", change: "▲ +12.4% this week", up: true, accent: "var(--neon-cyan)", iconBg: "rgba(0,245,255,0.12)" },
              { icon: "🏆", label: "Global Rank", value: "#142", change: "▲ +28 positions", up: true, accent: "var(--neon-yellow)", iconBg: "rgba(255,230,0,0.12)" },
              { icon: "⚔️", label: "Battles Won", value: "1,284", change: "▲ +47 today", up: true, accent: "var(--neon-pink)", iconBg: "rgba(255,45,138,0.12)" },
              { icon: "💎", label: "NFTs Owned", value: "32", change: "▼ sold 2 today", up: false, accent: "var(--purple)", iconBg: "rgba(123,47,255,0.12)" },
            ].map(s => (
              <div key={s.label} className="stat-card" style={{ "--accent": s.accent, "--icon-bg": s.iconBg }}>
                <div className="stat-card-icon">{s.icon}</div>
                <div className="stat-card-label">{s.label}</div>
                <div className="stat-card-value">{s.value}</div>
                <div className={`stat-card-change ${s.up ? "up" : "down"}`}>{s.change}</div>
              </div>
            ))}
          </div>

          <div className="mid-row">
            <div className="card">
              <div className="card-header">
                <div className="card-title">Earnings Overview</div>
                <div className="tab-row" style={{ marginBottom: 0 }}>
                  {["week", "month", "year"].map(t => (
                    <div key={t} className={`tab ${chartTab === t ? "active" : ""}`} onClick={() => setChartTab(t)}>{t}</div>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 20, marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: 1, textTransform: "uppercase" }}>This Week</div>
                  <div style={{ fontFamily: "Orbitron", fontSize: 28, fontWeight: 900, color: "white" }}>3,675 <span style={{ color: "var(--neon-cyan)", fontSize: 14 }}>$NXS</span></div>
                </div>
                <div style={{ alignSelf: "flex-end", color: "var(--neon-green)", fontSize: 13, fontWeight: 700, paddingBottom: 4 }}>▲ +18.2%</div>
              </div>
              <div className="chart-area">
                {chartData.map((d, i) => (
                  <div key={d.label} className="bar-wrap">
                    <div className="bar" style={{
                      height: `${(d.val / maxVal) * 100}%`,
                      background: i === 5 ? "linear-gradient(to top, var(--neon-cyan), var(--purple))" : "linear-gradient(to top, rgba(0,245,255,0.3), rgba(123,47,255,0.3))",
                      boxShadow: i === 5 ? "0 0 16px rgba(0,245,255,0.4)" : "none",
                    }} />
                    <div className="bar-label">{d.label}</div>
                  </div>
                ))}
              </div>
              <div className="chart-legend">
                <div className="legend-item"><div className="legend-dot" style={{ background: "var(--neon-cyan)" }} /> This week</div>
                <div className="legend-item"><div className="legend-dot" style={{ background: "rgba(0,245,255,0.3)" }} /> Previous</div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">Recent Activity</div>
                <div className="card-badge" style={{ background: "rgba(0,245,255,0.1)", color: "var(--neon-cyan)", border: "1px solid rgba(0,245,255,0.2)" }}>Live</div>
              </div>
              <div className="activity-list">
                {activities.map((a, i) => (
                  <div key={i} className="activity-item">
                    <div className="activity-icon" style={{ background: a.bg }}>{a.icon}</div>
                    <div className="activity-info">
                      <div className="activity-name">{a.name}</div>
                      <div className="activity-time">{a.time}</div>
                    </div>
                    <div className="activity-amount" style={{ color: a.color }}>{a.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bottom-row">
            <div className="card">
              <div className="card-header">
                <div className="card-title">🏆 Leaderboard</div>
                <div style={{ fontSize: 12, color: "var(--neon-cyan)", cursor: "pointer" }}>View All →</div>
              </div>
              <div className="lb-list">
                {leaderboard.map(p => (
                  <div key={p.rank} className={`lb-item ${p.me ? "me" : ""}`}>
                    <div className="lb-rank" style={{ color: p.color }}>{p.rank}</div>
                    <div className="lb-avatar" style={{ background: "rgba(255,255,255,0.06)" }}>{p.emoji}</div>
                    <div className="lb-name">
                      {p.name} {p.me && <span style={{ fontSize: 10, color: "var(--neon-cyan)", background: "rgba(0,245,255,0.1)", padding: "1px 6px", borderRadius: 4 }}>YOU</span>}
                      <small>{p.game}</small>
                    </div>
                    <div className="lb-score">{p.score}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">💎 NFT Vault</div>
                <div style={{ fontSize: 12, color: "var(--neon-cyan)", cursor: "pointer" }}>32 items →</div>
              </div>
              <div className="nft-grid">
                {nfts.map(n => (
                  <div key={n.name} className="nft-card">
                    <div className="nft-thumb" style={{ background: n.bg }}>{n.emoji}</div>
                    <div className="nft-info">
                      <div className="nft-name">{n.name}</div>
                      <div className="nft-price">{n.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
