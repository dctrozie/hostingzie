const demoBots = [
  { name: "Discord Community Bot", platform: "Discord", status: "Running", runtime: "02h 34m", color: "green" },
  { name: "Telegram Utility Bot", platform: "Telegram", status: "Running", runtime: "05h 12m", color: "green" },
  { name: "Test Bot", platform: "Discord", status: "Stopped", runtime: "—", color: "gray" }
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar glass">
        <div className="brand"><span className="brand-mark">B</span><span>BOTNEX <small>HOST</small></span></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav active" href="/">▦　Overview</a>
        <a className="nav" href="#bots">◈　My Bots</a>
        <a className="nav" href="#activity">◷　Activity Logs</a>
        <div className="sidebar-bottom">
          <div className="nav-label">SYSTEM</div>
          <a className="nav" href="#settings">⚙　Settings</a>
          <div className="profile"><div className="avatar">U</div><div><b>Your Account</b><small>Starter workspace</small></div></div>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div><span className="eyebrow">CONTROL CENTER</span><h1>Dashboard</h1><p>Monitor and manage your bot applications.</p></div>
          <button className="primary" onClick={() => alert("Connect the secure upload workflow to add a bot.")}>＋ Add New Bot</button>
        </header>

        <section className="stats">
          <article className="glass stat"><span>Total Applications</span><strong>03</strong><small>Across your workspace</small></article>
          <article className="glass stat"><span>Running</span><strong className="green-text">02</strong><small>Applications online</small></article>
          <article className="glass stat"><span>Stopped</span><strong>01</strong><small>Not currently running</small></article>
          <article className="glass stat"><span>Worker Status</span><strong className="green-text status-word">● Connected</strong><small>VPS agent connection is a setup step</small></article>
        </section>

        <section className="section-head" id="bots"><div><span className="eyebrow">YOUR WORKSPACE</span><h2>Applications</h2></div><button className="secondary">View all　↗</button></section>
        <section className="bot-list">
          {demoBots.map((bot) => (
            <article className="glass bot-row" key={bot.name}>
              <div className="bot-icon">{bot.platform === "Discord" ? "◉" : "➤"}</div>
              <div className="bot-info"><b>{bot.name}</b><span>{bot.platform} · Python</span></div>
              <div className={`pill ${bot.color}`}>● {bot.status}</div>
              <div className="runtime"><small>RUNTIME</small><b>{bot.runtime}</b></div>
              <div className="actions"><button title="Open console">Console</button><button title="Manage bot">Manage</button></div>
            </article>
          ))}
        </section>

        <section className="lower-grid">
          <article className="glass panel" id="activity"><span className="eyebrow">SYSTEM ACTIVITY</span><h3>Recent activity</h3><p className="muted">Your bot events and deployment logs will appear here once the backend is connected.</p></article>
          <article className="glass panel" id="settings"><span className="eyebrow">INFRASTRUCTURE</span><h3>Worker connection</h3><div className="connection"><i></i><b>Setup required</b></div><p className="muted">Deploy the Python worker on a persistent VPS and configure the dashboard environment variables.</p></article>
        </section>
        <footer>BOTNEX HOST <span>·</span> Bot infrastructure control panel</footer>
      </section>
    </main>
  );
}
