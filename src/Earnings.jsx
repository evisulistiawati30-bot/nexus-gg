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
  .topbar { display:flex; align-items:center; justify-content:space-between; margin-bottom:32px; }
  .page-title { font-family:'Orbitron',sans-serif; font-size:24px; font-weight:900; }
  .page-title span { background:linear-gradient(90deg,var(--neon-green),var(--neon-cyan)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  .stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; margin-bottom:28px; }
  .stat-card { background:var(--surface); border:1px solid var(--border); border-radius:18px; padding:22px; position:relative; overflow:hidden; transition:all 0.3s; }
  .stat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:var(--accent); }
  .stat-card:hover { transform:translateY(-4px); }
  .stat-icon { width:44px; height:44px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:20px; margin-bottom:16px; background:var(--icon-bg); }
  .stat-label { font-size:11px; color:rgba(255,255,255,0.35); letter-spacing:1.5px; text-transform:uppercase; margin-bottom:6px; }
  .stat-value { font-family:'Orbitron',sans-serif; font-size:26px; font-weight:900; color:white; margin-bottom:8px; }
  .stat-change { font-size:12px; font-weight:600; }
  .up { color:var(--neon-green); }
  .mid-row { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:28px; }
  .card { background:var(--surface); border:1px solid var(--border); border-radius:18px; padding:24px; }
  .card-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
  .card-title { font-family:'Orbitron',sans-serif; font-size:15px; font-weight:700; color:white; }
  .chart-wrap { position:relative; height:180px; display:flex; align-items:flex-end; gap:8px; }
  .chart-wrap::before { content:''; position:absolute; inset:0; background:repeating-linear-gradient(to bottom,rgba(255,255,255,0.03) 0,rgba(255,255,255,0.03) 1px,transparent 1px,transparent 45px); }
  .bar-col { flex:1; display:flex; flex-direction:column; align-items:center; gap:6px; position:relative; z-index:1; }
  .bar-fill { width:100%; border-radius:6px 6px 0 0; transition:all 0.3s; cursor:pointer; }
  .bar-lbl { font-size:10px; color:rgba(255,255,255,0.3); }
  .source-list { display:flex; flex-direction:column; gap:12px; }
  .source-item { display:flex; align-items:center; gap:14px; padding:14px; border-radius:12px; background:rgba(255,255,255,0.02); border:1px solid var(--border); }
  .source-icon { width:42px; height:42px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0; }
  .source-info { flex:1; }
  .source-name { font-size:14px; font-weight:700; color:white; margin-bottom:4px; }
  .source-bar-bg { height:4px; border-radius:4px; background:rgba(255,255,255,0.08); overflow:hidden; }
  .source-bar-fill { height:100%; border-radius:4px; }
  .source-amount { font-family:'Orbitron',sans-serif; font-size:14px; font-weight:700; color:var(--neon-green); }
  .history-table { width:100%; border-collapse:collapse; }
  .history-table th { font-size:11px; color:rgba(255,255,255,0.3); letter-spacing:1.5px; text-transform:uppercase; padding:0 16px 14px; text-align:left; border-bottom:1px solid var(--border); }
  .history-table td { padding:14px 16px; border-bottom:1px solid rgba(255,255,255,0.04); font-size:14px; }
  .history-table tr:last-child td { border-bottom:none; }
  .tx-type { display:inline-flex; align-items:center; gap:6px; padding:4px 12px; border-radius:20px; font-size:11px; font-weight:700; }
  .tx-hash { font-family:'Orbitron',sans-serif; font-size:11px; color:rgba(255,255,255,0.3); }
  .tab-row { display:flex; gap:4px; }
  .tab { padding:6px 16px; border-radius:8px; font-size:11px; font-weight:700; letter-spacing:1px; text-transform:uppercase; cursor:pointer; border:1px solid transparent; color:rgba(255,255,255,0.35); transition:all 0.2s; }
  .tab.active { color:var(--neon-cyan); border-color:rgba(0,245,255,0.3); background:rgba(0,245,255,0.06); }
  .withdraw-card { background:linear-gradient(135deg,rgba(57,255,20,0.06),rgba(0,245,255,0.06)); border:1px solid rgba(57,255,20,0.2); border-radius:18px; padding:24px; display:flex; align-items:center; justify-content:space-between; margin-bottom:28px; }
  .withdraw-info h3 { font-family:'Orbitron',sans-serif; font-size:18px; font-weight:900; color:white; margin-bottom:4px; }
  .withdraw-info p { font-size:13px; color:rgba(255,255,255,0.4); }
  .withdraw-btn { background:linear-gradient(135deg,var(--neon-green),var(--neon-cyan)); border:none; color:var(--deep); padding:14px 32px; font-family:'Orbitron',sans-serif; font-size:12px; font-weight:900; letter-spacing:2px; border-radius:10px; cursor:pointer; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .live-dot { display:inline-block; width:7px; height:7px; border-radius:50%; background:var(--neon-green); animation:pulse 2s infinite; margin-right:5px; }
`;

const weekData = [
  {label:"Mon",val:60},{label:"Tue",val:80},{label:"Wed",val:50},
  {label:"Thu",val:90},{label:"Fri",val:70},{label:"Sat",val:100},{label:"Sun",val:75},
];

const sources = [
  {icon:"⚔️",name:"Battle Rewards",amount:"1,840 $NXS",pct:48,color:"var(--neon-pink)",bg:"rgba(255,45,138,0.12)"},
  {icon:"🏆",name:"NFT Sales",amount:"980 $NXS",pct:26,color:"var(--neon-yellow)",bg:"rgba(255,230,0,0.12)"},
  {icon:"💎",name:"Staking Rewards",amount:"560 $NXS",pct:15,color:"var(--purple)",bg:"rgba(123,47,255,0.12)"},
  {icon:"🎯",name:"Quest Rewards",amount:"295 $NXS",pct:8,color:"var(--neon-cyan)",bg:"rgba(0,245,255,0.12)"},
  {icon:"👥",name:"Referral Bonus",amount:"100 $NXS",pct:3,color:"var(--neon-green)",bg:"rgba(57,255,20,0.12)"},
];

const history = [
  {type:"Battle",icon:"⚔️",typeBg:"rgba(255,45,138,0.15)",typeColor:"var(--neon-pink)",game:"CryptoLegends",amount:"+142 $NXS",usd:"+$0.60",time:"2 min ago",hash:"0x4f2a...8c1d"},
  {type:"NFT Sale",icon:"🏆",typeBg:"rgba(255,230,0,0.15)",typeColor:"var(--neon-yellow)",game:"Marketplace",amount:"+0.8 ETH",usd:"+$2,400",time:"18 min ago",hash:"0x9e1b...3f7a"},
  {type:"Quest",icon:"🎯",typeBg:"rgba(0,245,255,0.15)",typeColor:"var(--neon-cyan)",game:"Dragon Realm",amount:"+80 $NXS",usd:"+$0.34",time:"1 hr ago",hash:"0x2c8d...1e4f"},
  {type:"Staking",icon:"💎",typeBg:"rgba(123,47,255,0.15)",typeColor:"var(--purple)",game:"NXS Vault",amount:"+55 $NXS",usd:"+$0.23",time:"3 hr ago",hash:"0x7b3a...9c2e"},
  {type:"Battle",icon:"⚔️",typeBg:"rgba(255,45,138,0.15)",typeColor:"var(--neon-pink)",game:"StarFront Wars",amount:"+98 $NXS",usd:"+$0.41",time:"5 hr ago",hash:"0x1d5f...4a8b"},
];

const navItems = [
  {icon:"📊",label:"Dashboard",id:"dashboard",path:"/"},
  {icon:"🎮",label:"My Games",id:"games",path:"/games"},
  {icon:"🏆",label:"Leaderboard",id:"leaderboard",path:"/"},
  {icon:"💎",label:"NFT Vault",id:"nft",badge:"3",path:"/"},
  {icon:"💰",label:"Earnings",id:"earnings",path:"/earnings"},
];

export default function Earnings() {
  const [chartTab, setChartTab] = useState("week");
  const navigate = useNavigate();
  const maxVal = Math.max(...weekData.map(d => d.val));

  return (
    <>
      <style>{styles}</style>
      <div className="page">
        <aside className="sidebar">
          <div className="sidebar-logo">NEXUS<span style={{color:"var(--neon-pink)"}}>.</span>GG</div>
          {navItems.map(item => (
            <div key={item.id} className={`nav-item ${item.id==="earnings"?"active":""}`} onClick={() => navigate(item.path)}>
              <span>{item.icon}</span>{item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
        </aside>

        <main className="main">
          <div className="topbar">
            <div>
              <div className="page-title">💰 <span>Earnings</span></div>
              <div style={{fontSize:13,color:"rgba(255,255,255,0.35)",marginTop:4}}>
                <span className="live-dot"/>Total lifetime earnings tracker
              </div>
            </div>
          </div>

          <div className="stats-row">
            {[
              {icon:"💰",label:"Total Earned",value:"$4,820",change:"▲ +12.4% this week",accent:"var(--neon-green)",iconBg:"rgba(57,255,20,0.12)"},
              {icon:"📅",label:"This Month",value:"$1,240",change:"▲ +8.2% vs last",accent:"var(--neon-cyan)",iconBg:"rgba(0,245,255,0.12)"},
              {icon:"⚡",label:"Today",value:"$142",change:"▲ +3 battles",accent:"var(--neon-yellow)",iconBg:"rgba(255,230,0,0.12)"},
              {icon:"🔒",label:"Staked",value:"2,000 NXS",change:"▲ +5.2% APY",accent:"var(--purple)",iconBg:"rgba(123,47,255,0.12)"},
            ].map(s => (
              <div key={s.label} className="stat-card" style={{"--accent":s.accent,"--icon-bg":s.iconBg}}>
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-change up">{s.change}</div>
              </div>
            ))}
          </div>

          <div className="withdraw-card">
            <div className="withdraw-info">
              <h3>Available: 4,280 $NXS</h3>
              <p>≈ $17.98 USD • Wallet: 0x4a2f...9e1b</p>
            </div>
            <button className="withdraw-btn">Withdraw Now</button>
          </div>

          <div className="mid-row">
            <div className="card">
              <div className="card-header">
                <div className="card-title">Earnings Chart</div>
                <div className="tab-row">
                  {["week","month","year"].map(t => (
                    <div key={t} className={`tab ${chartTab===t?"active":""}`} onClick={() => setChartTab(t)}>{t}</div>
                  ))}
                </div>
              </div>
              <div style={{marginBottom:16}}>
                <div style={{fontFamily:"Orbitron",fontSize:28,fontWeight:900,color:"white"}}>3,675 <span style={{color:"var(--neon-green)",fontSize:14}}>$NXS</span></div>
                <div style={{color:"var(--neon-green)",fontSize:13,fontWeight:700}}>▲ +18.2% this week</div>
              </div>
              <div className="chart-wrap">
                {weekData.map((d,i) => (
                  <div key={d.label} className="bar-col">
                    <div className="bar-fill" style={{
                      height:`${(d.val/maxVal)*160}px`,
                      background: i===5?"linear-gradient(to top,var(--neon-green),var(--neon-cyan))":"linear-gradient(to top,rgba(57,255,20,0.3),rgba(0,245,255,0.3))",
                      boxShadow: i===5?"0 0 16px rgba(57,255,20,0.4)":"none",
                    }}/>
                    <div className="bar-lbl">{d.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">Earnings by Source</div>
              </div>
              <div className="source-list">
                {sources.map(s => (
                  <div key={s.name} className="source-item">
                    <div className="source-icon" style={{background:s.bg}}>{s.icon}</div>
                    <div className="source-info">
                      <div className="source-name">{s.name}</div>
                      <div className="source-bar-bg">
                        <div className="source-bar-fill" style={{width:`${s.pct}%`,background:s.color}}/>
                      </div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div className="source-amount">{s.amount}</div>
                      <div style={{fontSize:11,color:"rgba(255,255,255,0.3)"}}>{s.pct}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Transaction History</div>
              <div style={{fontSize:12,color:"var(--neon-cyan)",cursor:"pointer"}}>Export CSV →</div>
            </div>
            <table className="history-table">
              <thead>
                <tr>
                  <th>Type</th><th>Game</th><th>Amount</th><th>USD</th><th>Time</th><th>TX Hash</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h,i) => (
                  <tr key={i}>
                    <td><div className="tx-type" style={{background:h.typeBg,color:h.typeColor}}>{h.icon} {h.type}</div></td>
                    <td style={{color:"rgba(255,255,255,0.6)"}}>{h.game}</td>
                    <td style={{fontFamily:"Orbitron",fontSize:13,fontWeight:700,color:"var(--neon-green)"}}>{h.amount}</td>
                    <td style={{color:"rgba(255,255,255,0.5)"}}>{h.usd}</td>
                    <td style={{color:"rgba(255,255,255,0.35)",fontSize:12}}>{h.time}</td>
                    <td className="tx-hash">{h.hash}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </>
  );
}
