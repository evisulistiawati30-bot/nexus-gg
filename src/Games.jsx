import { useState } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600;700&display=swap');
  :root { --neon-pink:#FF2D8A; --neon-cyan:#00F5FF; --neon-green:#39FF14; --neon-yellow:#FFE600; --purple:#7B2FFF; --deep:#050510; --surface:rgba(255,255,255,0.04); --border:rgba(255,255,255,0.07); }
  * { margin:0; padding:0; box-sizing:border-box; }
  .page { display:flex; min-height:100vh; background:var(--deep); font-family:'Rajdhani',sans-serif; color:white; }
  .sidebar { width:240px; background:rgba(255,255,255,0.02); border-right:1px solid var(--border); padding:28px 0; display:flex; flex-direction:column; position:fixed; top:0; left:0; bottom:0; z-index:50; }
  .sidebar-logo { font-family:'Orbitron',sans-serif; font-size:20px; font-weight:900; background:linear-gradient(90deg,var(--neon-cyan),var(--neon-pink)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; padding:0 24px 28px; border-bottom:1px solid var(--border); letter-spacing:2px; }
  .nav-item { display:flex; align-items:center; gap:12px; padding:11px 24px; cursor:pointer; color:rgba(255,255,255,0.45); font-size:14px; font-weight:600; border-left:3px solid transparent; transition:all 0.2s; }
  .nav-item:hover { color:white; background:rgba(255,255,255,0.04); border-left-color:rgba(255,255,255,0.2); }
  .nav-item.active { color:white; background:rgba(0,245,255,0.06); border-left-color:var(--neon-cyan); }
  .nav-badge { margin-left:auto; background:var(--neon-pink); color:white; font-size:10px; font-weight:700; padding:2px 7px; border-radius:20px; }
  .main { margin-left:240px; flex:1; padding:32px; }
  .topbar { display:flex; align-items:center; justify-content:space-between; margin-bottom:32px; }
  .page-title { font-family:'Orbitron',sans-serif; font-size:24px; font-weight:900; }
  .page-title span { background:linear-gradient(90deg,var(--neon-cyan),var(--neon-pink)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  .filters { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:28px; }
  .filter-btn { padding:8px 20px; border-radius:20px; font-size:12px; font-weight:700; letter-spacing:1px; text-transform:uppercase; cursor:pointer; border:1px solid var(--border); color:rgba(255,255,255,0.4); background:transparent; transition:all 0.2s; }
  .filter-btn:hover { color:white; border-color:rgba(255,255,255,0.3); }
  .filter-btn.active { color:var(--neon-cyan); border-color:var(--neon-cyan); background:rgba(0,245,255,0.08); }
  .games-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:24px; }
  .game-card { background:var(--surface); border:1px solid var(--border); border-radius:20px; overflow:hidden; cursor:pointer; transition:all 0.3s; }
  .game-card:hover { transform:translateY(-6px); border-color:rgba(255,255,255,0.15); box-shadow:0 20px 40px rgba(0,0,0,0.4); }
  .game-thumb { height:160px; display:flex; align-items:center; justify-content:center; font-size:64px; position:relative; }
  .game-badge { position:absolute; top:12px; right:12px; padding:4px 10px; border-radius:20px; font-size:10px; font-weight:700; letter-spacing:1px; }
  .game-body { padding:20px; }
  .game-name { font-family:'Orbitron',sans-serif; font-size:15px; font-weight:700; color:white; margin-bottom:6px; }
  .game-genre { font-size:11px; color:rgba(255,255,255,0.35); letter-spacing:1px; text-transform:uppercase; margin-bottom:14px; }
  .game-stats { display:flex; justify-content:space-between; padding-top:14px; border-top:1px solid var(--border); }
  .game-stat-label { font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px; }
  .game-stat-value { font-family:'Orbitron',sans-serif; font-size:14px; font-weight:700; }
  .play-btn { width:100%; margin-top:14px; padding:10px; border-radius:10px; border:none; font-family:'Orbitron',sans-serif; font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase; cursor:pointer; transition:all 0.3s; }
`;

const allGames = [
  { emoji:"🗡️", name:"CryptoLegends", genre:"RPG / Adventure", bg:"linear-gradient(135deg,#1a0030,#7B2FFF)", badge:"HOT", badgeBg:"rgba(255,45,138,0.8)", reward:"+420 $NXS/day", players:"142K", rating:"4.9", btnBg:"linear-gradient(135deg,var(--neon-pink),var(--purple))", category:"RPG" },
  { emoji:"🚀", name:"StarFront Wars", genre:"Strategy / Shooter", bg:"linear-gradient(135deg,#001a3d,#0070FF)", badge:"NEW", badgeBg:"rgba(0,112,255,0.8)", reward:"+280 $NXS/day", players:"89K", rating:"4.7", btnBg:"linear-gradient(135deg,#0070FF,var(--neon-cyan))", category:"Strategy" },
  { emoji:"🐉", name:"Dragon Realm", genre:"MMORPG / PvP", bg:"linear-gradient(135deg,#3d0010,#FF2D8A)", badge:"TOP", badgeBg:"rgba(255,230,0,0.8)", reward:"+560 $NXS/day", players:"210K", rating:"5.0", btnBg:"linear-gradient(135deg,var(--neon-pink),var(--neon-yellow))", category:"MMORPG" },
  { emoji:"⚡", name:"NeonRacer X", genre:"Racing / Arcade", bg:"linear-gradient(135deg,#002020,#00F5FF)", badge:"LIVE", badgeBg:"rgba(57,255,20,0.8)", reward:"+190 $NXS/day", players:"67K", rating:"4.5", btnBg:"linear-gradient(135deg,var(--neon-cyan),var(--neon-green))", category:"Racing" },
  { emoji:"🏰", name:"Kingdom Wars", genre:"Strategy / RTS", bg:"linear-gradient(135deg,#1a1a00,#FFE600)", badge:"", badgeBg:"", reward:"+310 $NXS/day", players:"95K", rating:"4.6", btnBg:"linear-gradient(135deg,var(--neon-yellow),var(--neon-orange))", category:"Strategy" },
  { emoji:"🎯", name:"ShadowHunter", genre:"FPS / Shooter", bg:"linear-gradient(135deg,#0a0a0a,#444)", badge:"", badgeBg:"", reward:"+240 $NXS/day", players:"78K", rating:"4.4", btnBg:"linear-gradient(135deg,#444,#888)", category:"Shooter" },
];

const navItems = [
  { icon:"📊", label:"Dashboard", id:"dashboard", path:"/" },
  { icon:"🎮", label:"My Games", id:"games", path:"/games" },
  { icon:"🏆", label:"Leaderboard", id:"leaderboard", path:"/" },
  { icon:"💎", label:"NFT Vault", id:"nft", badge:"3", path:"/" },
  { icon:"💰", label:"Earnings", id:"earnings", path:"/" },
];

const categories = ["All", "RPG", "Strategy", "MMORPG", "Racing", "Shooter"];

export default function Games() {
  const [activeFilter, setActiveFilter] = useState("All");
  const navigate = useNavigate();

  const filtered = activeFilter === "All" ? allGames : allGames.filter(g => g.category === activeFilter);

  return (
    <>
      <style>{styles}</style>
      <div className="page">
        <aside className="sidebar">
          <div className="sidebar-logo">NEXUS<span style={{color:"var(--neon-pink)"}}>.</span>GG</div>
          {navItems.map(item => (
            <div key={item.id} className={`nav-item ${item.id === "games" ? "active" : ""}`} onClick={() => navigate(item.path)}>
              <span>{item.icon}</span>{item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
        </aside>

        <main className="main">
          <div className="topbar">
            <div>
              <div className="page-title">🎮 <span>My Games</span></div>
              <div style={{fontSize:13, color:"rgba(255,255,255,0.35)", marginTop:4}}>6 games available • Earn $NXS daily</div>
            </div>
          </div>

          <div className="filters">
            {categories.map(c => (
              <button key={c} className={`filter-btn ${activeFilter === c ? "active" : ""}`} onClick={() => setActiveFilter(c)}>{c}</button>
            ))}
          </div>

          <div className="games-grid">
            {filtered.map(g => (
              <div key={g.name} className="game-card">
                <div className="game-thumb" style={{background: g.bg}}>
                  {g.emoji}
                  {g.badge && <div className="game-badge" style={{background: g.badgeBg, color:"white"}}>{g.badge}</div>}
                </div>
                <div className="game-body">
                  <div className="game-name">{g.name}</div>
                  <div className="game-genre">{g.genre}</div>
                  <div className="game-stats">
                    <div>
                      <div className="game-stat-label">Daily Earn</div>
                      <div className="game-stat-value" style={{color:"var(--neon-green)"}}>{g.reward}</div>
                    </div>
                    <div>
                      <div className="game-stat-label">Players</div>
                      <div className="game-stat-value" style={{color:"var(--neon-cyan)"}}>{g.players}</div>
                    </div>
                    <div>
                      <div className="game-stat-label">Rating</div>
                      <div className="game-stat-value" style={{color:"var(--neon-yellow)"}}>{g.rating} ⭐</div>
                    </div>
                  </div>
                  <button className="play-btn" style={{background: g.btnBg, color:"white"}}>▶ Play Now</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
