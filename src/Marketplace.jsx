import { useState } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600;700&display=swap');
  :root { --neon-pink:#FF2D8A; --neon-cyan:#00F5FF; --neon-green:#39FF14; --neon-yellow:#FFE600; --neon-orange:#FF6B00; --purple:#7B2FFF; --deep:#050510; --surface:rgba(255,255,255,0.04); --border:rgba(255,255,255,0.07); }
  * { margin:0; padding:0; box-sizing:border-box; }
  .page { display:flex; min-height:100vh; background:var(--deep); font-family:'Rajdhani',sans-serif; color:white; }
  .sidebar { width:240px; background:rgba(255,255,255,0.02); border-right:1px solid var(--border); padding:28px 0; display:flex; flex-direction:column; position:fixed; top:0; left:0; bottom:0; z-index:50; }
  .sidebar-logo { font-family:'Orbitron',sans-serif; font-size:20px; font-weight:900; background:linear-gradient(90deg,var(--neon-cyan),var(--neon-pink)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; padding:0 24px 28px; border-bottom:1px solid var(--border); letter-spacing:2px; }
  .nav-item { display:flex; align-items:center; gap:12px; padding:11px 24px; cursor:pointer; color:rgba(255,255,255,0.45); font-size:14px; font-weight:600; border-left:3px solid transparent; transition:all 0.2s; }
  .nav-item:hover { color:white; background:rgba(255,255,255,0.04); border-left-color:rgba(255,255,255,0.2); }
  .nav-item.active { color:white; background:rgba(0,245,255,0.06); border-left-color:var(--neon-cyan); }
  .nav-badge { margin-left:auto; background:var(--neon-pink); color:white; font-size:10px; font-weight:700; padding:2px 7px; border-radius:20px; }
  .main { margin-left:240px; flex:1; padding:32px; }
  .topbar { display:flex; align-items:center; justify-content:space-between; margin-bottom:28px; flex-wrap:wrap; gap:16px; }
  .page-title { font-family:'Orbitron',sans-serif; font-size:24px; font-weight:900; }
  .page-title span { background:linear-gradient(90deg,var(--neon-pink),var(--purple)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  .search-input { background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:10px 18px; color:white; font-family:'Rajdhani',sans-serif; font-size:14px; outline:none; width:260px; }
  .search-input::placeholder { color:rgba(255,255,255,0.25); }
  .search-input:focus { border-color:rgba(0,245,255,0.3); }
  .stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:24px; }
  .stat-card { background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:18px; position:relative; overflow:hidden; }
  .stat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:var(--accent); }
  .stat-label { font-size:10px; color:rgba(255,255,255,0.35); letter-spacing:1.5px; text-transform:uppercase; margin-bottom:6px; }
  .stat-value { font-family:'Orbitron',sans-serif; font-size:22px; font-weight:900; color:white; }
  .stat-change { font-size:11px; font-weight:600; margin-top:4px; color:var(--neon-green); }
  .filter-row { display:flex; gap:10px; margin-bottom:24px; flex-wrap:wrap; align-items:center; }
  .filter-btn { padding:8px 18px; border-radius:20px; font-size:12px; font-weight:700; letter-spacing:1px; text-transform:uppercase; cursor:pointer; border:1px solid var(--border); color:rgba(255,255,255,0.4); background:transparent; transition:all 0.2s; }
  .filter-btn:hover { color:white; border-color:rgba(255,255,255,0.3); }
  .filter-btn.active { color:var(--neon-pink); border-color:var(--neon-pink); background:rgba(255,45,138,0.08); }
  .sort-select { background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:8px 14px; color:rgba(255,255,255,0.6); font-family:'Rajdhani',sans-serif; font-size:13px; outline:none; margin-left:auto; cursor:pointer; }
  .nft-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:20px; }
  .nft-card { background:var(--surface); border:1px solid var(--border); border-radius:20px; overflow:hidden; cursor:pointer; transition:all 0.3s; position:relative; }
  .nft-card:hover { transform:translateY(-6px); border-color:rgba(255,255,255,0.15); box-shadow:0 20px 40px rgba(0,0,0,0.5); }
  .nft-thumb { height:200px; display:flex; align-items:center; justify-content:center; font-size:80px; position:relative; overflow:hidden; }
  .nft-thumb::after { content:''; position:absolute; inset:0; background:linear-gradient(to bottom,transparent 50%,rgba(5,5,16,0.8) 100%); }
  .nft-rarity { position:absolute; top:12px; left:12px; padding:4px 10px; border-radius:20px; font-size:10px; font-weight:700; letter-spacing:1px; z-index:1; }
  .nft-like { position:absolute; top:12px; right:12px; width:32px; height:32px; border-radius:50%; background:rgba(255,255,255,0.1); display:flex; align-items:center; justify-content:center; font-size:14px; z-index:1; transition:all 0.2s; cursor:pointer; }
  .nft-like:hover { background:rgba(255,45,138,0.3); }
  .nft-body { padding:16px; }
  .nft-collection { font-size:10px; color:rgba(255,255,255,0.35); letter-spacing:1px; text-transform:uppercase; margin-bottom:4px; }
  .nft-name { font-family:'Orbitron',sans-serif; font-size:14px; font-weight:700; color:white; margin-bottom:12px; }
  .nft-meta { display:flex; justify-content:space-between; align-items:flex-end; }
  .nft-price-label { font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:2px; }
  .nft-price { font-family:'Orbitron',sans-serif; font-size:16px; font-weight:900; }
  .nft-usd { font-size:11px; color:rgba(255,255,255,0.3); margin-top:2px; }
  .buy-btn { padding:8px 18px; border-radius:8px; border:none; font-family:'Orbitron',sans-serif; font-size:10px; font-weight:700; letter-spacing:1px; cursor:pointer; transition:all 0.2s; }
  .buy-btn:hover { transform:scale(1.05); }
  .load-more { display:flex; justify-content:center; margin-top:32px; }
  .load-btn { background:transparent; border:1px solid var(--border); color:rgba(255,255,255,0.5); padding:12px 40px; border-radius:10px; font-family:'Orbitron',sans-serif; font-size:12px; font-weight:700; letter-spacing:2px; cursor:pointer; transition:all 0.2s; }
  .load-btn:hover { border-color:var(--neon-cyan); color:var(--neon-cyan); }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .live-dot { display:inline-block; width:7px; height:7px; border-radius:50%; background:var(--neon-green); animation:pulse 2s infinite; margin-right:5px; }
`;

const nfts = [
  { emoji:"🗡️", name:"Dragon Blade #001", collection:"CryptoLegends", bg:"linear-gradient(135deg,#1a0030,#7B2FFF)", rarity:"Legendary", rarityBg:"rgba(255,215,0,0.2)", rarityColor:"#FFD700", price:"2.4 ETH", usd:"≈ $7,200", btnBg:"linear-gradient(135deg,var(--neon-yellow),var(--neon-orange))", btnColor:"#000", category:"Weapon" },
  { emoji:"🛡️", name:"Neon Shield #042", collection:"CryptoLegends", bg:"linear-gradient(135deg,#001a3d,#0070FF)", rarity:"Epic", rarityBg:"rgba(123,47,255,0.3)", rarityColor:"var(--purple)", price:"1.1 ETH", usd:"≈ $3,300", btnBg:"linear-gradient(135deg,var(--purple),var(--neon-cyan))", btnColor:"white", category:"Armor" },
  { emoji:"👑", name:"Gold Crown #007", collection:"Dragon Realm", bg:"linear-gradient(135deg,#3d2000,#FF6B00)", rarity:"Legendary", rarityBg:"rgba(255,215,0,0.2)", rarityColor:"#FFD700", price:"3.8 ETH", usd:"≈ $11,400", btnBg:"linear-gradient(135deg,var(--neon-orange),var(--neon-yellow))", btnColor:"#000", category:"Accessory" },
  { emoji:"🔮", name:"Mana Orb #128", collection:"Dragon Realm", bg:"linear-gradient(135deg,#1a003d,#FF2D8A)", rarity:"Rare", rarityBg:"rgba(0,245,255,0.2)", rarityColor:"var(--neon-cyan)", price:"0.9 ETH", usd:"≈ $2,700", btnBg:"linear-gradient(135deg,var(--neon-pink),var(--purple))", btnColor:"white", category:"Magic" },
  { emoji:"⚡", name:"Storm Ring #055", collection:"StarFront", bg:"linear-gradient(135deg,#002020,#00F5FF)", rarity:"Epic", rarityBg:"rgba(123,47,255,0.3)", rarityColor:"var(--purple)", price:"1.6 ETH", usd:"≈ $4,800", btnBg:"linear-gradient(135deg,var(--neon-cyan),var(--neon-green))", btnColor:"#000", category:"Accessory" },
  { emoji:"🏹", name:"Arc Bow #033", collection:"StarFront", bg:"linear-gradient(135deg,#003d10,#39FF14)", rarity:"Rare", rarityBg:"rgba(0,245,255,0.2)", rarityColor:"var(--neon-cyan)", price:"2.0 ETH", usd:"≈ $6,000", btnBg:"linear-gradient(135deg,var(--neon-green),var(--neon-cyan))", btnColor:"#000", category:"Weapon" },
  { emoji:"🦋", name:"Soul Wings #019", collection:"Dragon Realm", bg:"linear-gradient(135deg,#1a001a,#FF2D8A)", rarity:"Uncommon", rarityBg:"rgba(57,255,20,0.15)", rarityColor:"var(--neon-green)", price:"0.5 ETH", usd:"≈ $1,500", btnBg:"linear-gradient(135deg,var(--neon-pink),var(--neon-orange))", btnColor:"white", category:"Armor" },
  { emoji:"🌟", name:"Star Pendant #088", collection:"StarFront", bg:"linear-gradient(135deg,#1a1a00,#FFE600)", rarity:"Uncommon", rarityBg:"rgba(57,255,20,0.15)", rarityColor:"var(--neon-green)", price:"0.7 ETH", usd:"≈ $2,100", btnBg:"linear-gradient(135deg,var(--neon-yellow),var(--neon-green))", btnColor:"#000", category:"Accessory" },
];

const navItems = [
  {icon:"📊",label:"Dashboard",id:"dashboard",path:"/"},
  {icon:"🎮",label:"My Games",id:"games",path:"/games"},
  {icon:"🏆",label:"Leaderboard",id:"leaderboard",path:"/"},
  {icon:"💎",label:"NFT Vault",id:"nft",badge:"3",path:"/"},
  {icon:"💰",label:"Earnings",id:"earnings",path:"/earnings"},
  {icon:"🌐",label:"Marketplace",id:"market",path:"/marketplace"},
];

const categories = ["All","Weapon","Armor","Accessory","Magic"];
const rarities = ["All","Legendary","Epic","Rare","Uncommon"];

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeRarity, setActiveRarity] = useState("All");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState({});
  const navigate = useNavigate();

  const filtered = nfts.filter(n => {
    const matchCat = activeCategory === "All" || n.category === activeCategory;
    const matchRar = activeRarity === "All" || n.rarity === activeRarity;
    const matchSearch = n.name.toLowerCase().includes(search.toLowerCase()) || n.collection.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchRar && matchSearch;
  });

  const toggleLike = (e, name) => {
    e.stopPropagation();
    setLiked(prev => ({...prev, [name]: !prev[name]}));
  };

  return (
    <>
      <style>{styles}</style>
      <div className="page">
        <aside className="sidebar">
          <div className="sidebar-logo">NEXUS<span style={{color:"var(--neon-pink)"}}>.</span>GG</div>
          {navItems.map(item => (
            <div key={item.id} className={`nav-item ${item.id==="market"?"active":""}`} onClick={() => navigate(item.path)}>
              <span>{item.icon}</span>{item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
        </aside>

        <main className="main">
          <div className="topbar">
            <div>
              <div className="page-title">🌐 <span>Marketplace</span></div>
              <div style={{fontSize:13,color:"rgba(255,255,255,0.35)",marginTop:4}}>
                <span className="live-dot"/>Trade NFTs • {filtered.length} items found
              </div>
            </div>
            <input className="search-input" placeholder="🔍 Search NFTs, collections..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div className="stats-row">
            {[
              {label:"Total Volume",value:"$48.2M",change:"▲ +8.4% today",accent:"var(--neon-cyan)"},
              {label:"Floor Price",value:"0.5 ETH",change:"▲ +2.1%",accent:"var(--neon-green)"},
              {label:"Items Listed",value:"12,480",change:"▲ +142 new",accent:"var(--neon-pink)"},
              {label:"Owners",value:"3,240",change:"▲ +28 today",accent:"var(--purple)"},
            ].map(s => (
              <div key={s.label} className="stat-card" style={{"--accent":s.accent}}>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-change">{s.change}</div>
              </div>
            ))}
          </div>

          <div className="filter-row">
            <span style={{fontSize:12,color:"rgba(255,255,255,0.3)",letterSpacing:1,textTransform:"uppercase"}}>Category:</span>
            {categories.map(c => (
              <button key={c} className={`filter-btn ${activeCategory===c?"active":""}`} onClick={() => setActiveCategory(c)}>{c}</button>
            ))}
            <select className="sort-select">
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
              <option>Most Popular</option>
            </select>
          </div>

          <div className="filter-row" style={{marginTop:-12}}>
            <span style={{fontSize:12,color:"rgba(255,255,255,0.3)",letterSpacing:1,textTransform:"uppercase"}}>Rarity:</span>
            {rarities.map(r => (
              <button key={r} className={`filter-btn ${activeRarity===r?"active":""}`} onClick={() => setActiveRarity(r)}>{r}</button>
            ))}
          </div>

          <div className="nft-grid">
            {filtered.map(n => (
              <div key={n.name} className="nft-card">
                <div className="nft-thumb" style={{background:n.bg}}>
                  <div className="nft-rarity" style={{background:n.rarityBg,color:n.rarityColor}}>{n.rarity}</div>
                  <div className="nft-like" onClick={e => toggleLike(e, n.name)}>
                    {liked[n.name] ? "❤️" : "🤍"}
                  </div>
                  {n.emoji}
                </div>
                <div className="nft-body">
                  <div className="nft-collection">{n.collection}</div>
                  <div className="nft-name">{n.name}</div>
                  <div className="nft-meta">
                    <div>
                      <div className="nft-price-label">Current Price</div>
                      <div className="nft-price" style={{color:"var(--neon-cyan)"}}>{n.price}</div>
                      <div className="nft-usd">{n.usd}</div>
                    </div>
                    <button className="buy-btn" style={{background:n.btnBg,color:n.btnColor}}>Buy Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{textAlign:"center",padding:"60px 0",color:"rgba(255,255,255,0.3)"}}>
              <div style={{fontSize:48,marginBottom:16}}>🔍</div>
              <div style={{fontFamily:"Orbitron",fontSize:16}}>No items found</div>
            </div>
          )}

          <div className="load-more">
            <button className="load-btn">Load More Items</button>
          </div>
        </main>
      </div>
    </>
  );
}
