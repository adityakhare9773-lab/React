import { useState, useEffect, useRef, useCallback } from "react";

const T = {
  bg:       "#080810",
  surface:  "#0E0E1C",
  card:     "#12122A",
  hover:    "#1A1A35",
  border:   "#1E1E3A",
  accent:   "#E63946",
  accentDim:"#E6394622",
  gold:     "#FFD060",
  green:    "#2ECC71",
  blue:     "#4FC3F7",
  text:     "#F0F0F8",
  muted:    "#8888AA",
  dim:      "#44445A",
};

const G = {
  red:  "linear-gradient(135deg,#E63946,#C1121F)",
  gold: "linear-gradient(135deg,#FFD060,#F4A200)",
  blue: "linear-gradient(135deg,#4FC3F7,#0277BD)",
  dark: "linear-gradient(180deg,#0E0E1C,#080810)",
};

const ALL_VIDEOS = [
  { id:1,  title:"Data Structures & Algorithms — Full Course 2024",           channel:"CS Academy",        views:"2.4M", viewsNum:2400000, time:"3 days ago",  duration:"4:32:10", durSec:16330, thumb:"https://picsum.photos/seed/ds1/640/360",     avatar:"https://picsum.photos/seed/av1/80/80",  tags:["DSA","Python","Interview"],      likes:48000,  subscribers:"890K", desc:"Complete guide to data structures and algorithms from scratch to advanced — arrays, linked lists, trees, graphs, DP. Perfect for placements and FAANG interviews.", rating:4.9, comments:[{id:1,user:"Rahul K",text:"Best DSA course ever! Got placed at Google 🎉",time:"2 days ago",likes:312},{id:2,user:"Priya S",text:"Chapter timestamps in description are super helpful",time:"1 day ago",likes:89},{id:3,user:"Arjun M",text:"Please make a system design series next!",time:"5 hours ago",likes:44}] },
  { id:2,  title:"Python for Beginners — Zero to Hero Complete Bootcamp",      channel:"CodeWithPython",    views:"6.2M", viewsNum:6200000, time:"2 days ago",  duration:"5:10:00", durSec:18600, thumb:"https://picsum.photos/seed/py2/640/360",     avatar:"https://picsum.photos/seed/av2/80/80",  tags:["Python","Beginner"],             likes:180000, subscribers:"3.4M", desc:"Learn Python from scratch: variables, loops, functions, OOP, file handling, and projects. Build 10 real-world programs by the end.", rating:4.9, comments:[{id:1,user:"Sneha R",text:"I wrote my first Python script after this! 🐍",time:"1 day ago",likes:540},{id:2,user:"Vikram T",text:"OOP section at 3:20 is the best explanation I've found",time:"6 hours ago",likes:210}] },
  { id:3,  title:"JavaScript & ES6+ Complete Course — DOM, APIs, Async",       channel:"DevSpark",          views:"4.1M", viewsNum:4100000, time:"5 days ago",  duration:"6:45:00", durSec:24300, thumb:"https://picsum.photos/seed/js3/640/360",     avatar:"https://picsum.photos/seed/av3/80/80",  tags:["JavaScript","Web Dev"],          likes:112000, subscribers:"3.2M", desc:"Master modern JavaScript: closures, promises, async/await, fetch API, DOM manipulation, and ES6+ features. Includes mini-projects.", rating:4.8, comments:[{id:1,user:"Ananya B",text:"Finally understand Promises! This was gold",time:"4 days ago",likes:430},{id:2,user:"Dev P",text:"The event loop explanation blew my mind",time:"2 days ago",likes:215}] },
  { id:4,  title:"Machine Learning A–Z: Python, Sklearn & TensorFlow",         channel:"AIVault",           views:"3.9M", viewsNum:3900000, time:"1 week ago",  duration:"8:45:00", durSec:31500, thumb:"https://picsum.photos/seed/ml4/640/360",     avatar:"https://picsum.photos/seed/av4/80/80",  tags:["AI/ML","Python"],                likes:95000,  subscribers:"1.8M", desc:"Learn ML from first principles: linear regression, classification, decision trees, neural networks, CNNs, and model deployment with Flask.", rating:4.7, comments:[{id:1,user:"Rohan V",text:"Built my first ML model after this. Thank you!",time:"4 days ago",likes:178},{id:2,user:"Tanya M",text:"CNN section at 6:30 is incredibly clear",time:"2 days ago",likes:92}] },
  { id:5,  title:"React JS Full Course 2024 — Hooks, Redux, Next.js",          channel:"DevSpark",          views:"5.5M", viewsNum:5500000, time:"3 days ago",  duration:"9:20:00", durSec:33600, thumb:"https://picsum.photos/seed/react5/640/360",  avatar:"https://picsum.photos/seed/av3/80/80",  tags:["React","Web Dev","JavaScript"],  likes:160000, subscribers:"3.2M", desc:"Master React from the ground up: functional components, hooks (useState, useEffect, useContext), Redux Toolkit, and Next.js App Router.", rating:4.9, comments:[{id:1,user:"Ayush N",text:"Built a full e-commerce app after this!",time:"2 days ago",likes:743},{id:2,user:"Ishaan D",text:"Redux section is the clearest I've seen anywhere",time:"1 day ago",likes:312}] },
  { id:6,  title:"System Design Interview — Complete Guide for SDE Roles",      channel:"TechInterviewPro", views:"2.8M", viewsNum:2800000, time:"4 days ago",  duration:"5:00:00", durSec:18000, thumb:"https://picsum.photos/seed/sd6/640/360",     avatar:"https://picsum.photos/seed/av6/80/80",  tags:["System Design","Interview"],     likes:88000,  subscribers:"1.1M", desc:"Learn to design scalable systems: URL shortener, Twitter feed, WhatsApp, Netflix CDN. Covers load balancing, caching, databases, microservices.", rating:4.8, comments:[{id:1,user:"Karan J",text:"Cracked my Flipkart interview after this!",time:"3 days ago",likes:890},{id:2,user:"Simran L",text:"The database sharding explanation is top notch",time:"1 day ago",likes:320}] },
  { id:7,  title:"C++ STL — Vectors, Maps, Sets, Sorting & More",              channel:"CppMaster",         views:"1.8M", viewsNum:1800000, time:"6 days ago",  duration:"3:15:00", durSec:11700, thumb:"https://picsum.photos/seed/cpp7/640/360",    avatar:"https://picsum.photos/seed/av7/80/80",  tags:["C++","DSA","Competitive"],       likes:62000,  subscribers:"720K", desc:"Deep dive into the C++ Standard Template Library: all containers, iterators, algorithms, lambda functions, and competitive programming tricks.", rating:4.7, comments:[{id:1,user:"Pooja T",text:"Finally understand map vs unordered_map!",time:"5 days ago",likes:180},{id:2,user:"Neel S",text:"This made competitive coding so much easier",time:"3 days ago",likes:95}] },
  { id:8,  title:"SQL & Databases Complete Course — MySQL, PostgreSQL",         channel:"DBWizard",          views:"2.2M", viewsNum:2200000, time:"1 week ago",  duration:"5:30:00", durSec:19800, thumb:"https://picsum.photos/seed/sql8/640/360",    avatar:"https://picsum.photos/seed/av8/80/80",  tags:["SQL","Backend"],                 likes:74000,  subscribers:"950K", desc:"Master SQL from basics to advanced: JOINs, subqueries, stored procedures, triggers, indexing, and performance optimization. Real project included.", rating:4.8, comments:[{id:1,user:"Harsh P",text:"SQL joins finally clicked after watching this twice",time:"6 days ago",likes:340},{id:2,user:"Riya K",text:"Used this to pass my college DBMS viva!",time:"2 days ago",likes:128}] },
  { id:9,  title:"Git & GitHub for Developers — Branches, PRs, CI/CD",         channel:"DevOpsHub",         views:"1.4M", viewsNum:1400000, time:"2 days ago",  duration:"2:40:00", durSec:9600,  thumb:"https://picsum.photos/seed/git9/640/360",    avatar:"https://picsum.photos/seed/av9/80/80",  tags:["Git","DevOps"],                  likes:51000,  subscribers:"680K", desc:"Everything about Git you actually need: branching strategies, rebasing, merge conflicts, pull requests, GitHub Actions, and deploying with CI/CD.", rating:4.6, comments:[{id:1,user:"Neha G",text:"No more 'git push -f' disasters 😂",time:"1 day ago",likes:410},{id:2,user:"Sam D",text:"GitHub Actions section saved my internship project",time:"12 hours ago",likes:88}] },
  { id:10, title:"Operating Systems — Processes, Threads, Memory & Scheduling", channel:"CS Academy",        views:"1.1M", viewsNum:1100000, time:"10 days ago", duration:"4:10:00", durSec:15000, thumb:"https://picsum.photos/seed/os10/640/360",    avatar:"https://picsum.photos/seed/av1/80/80",  tags:["CS Fundamentals","Interview"],   likes:39000,  subscribers:"890K", desc:"OS concepts for placements: process scheduling, deadlocks, virtual memory, paging, segmentation, and file systems. Essential for GATE and SDE interviews.", rating:4.7, comments:[{id:1,user:"Tanmay R",text:"Best OS lecture for GATE & placements both!",time:"8 days ago",likes:220},{id:2,user:"Preet S",text:"Deadlock examples are really intuitive here",time:"5 days ago",likes:77}] },
  { id:11, title:"Node.js & Express.js — Build REST APIs from Scratch",         channel:"BackendBros",       views:"2.6M", viewsNum:2600000, time:"4 days ago",  duration:"4:50:00", durSec:17400, thumb:"https://picsum.photos/seed/node11/640/360",  avatar:"https://picsum.photos/seed/av11/80/80", tags:["Node.js","Backend","JavaScript"], likes:82000,  subscribers:"1.2M", desc:"Full backend with Node.js: event loop, Express routing, middleware, JWT auth, MongoDB integration, and deploying your REST API to Railway.", rating:4.8, comments:[{id:1,user:"Ritika B",text:"Built my first backend API and deployed it!",time:"3 days ago",likes:295},{id:2,user:"Luv M",text:"JWT auth explanation at 3:10 is perfect",time:"1 day ago",likes:143}] },
  { id:12, title:"Competitive Programming — Codeforces & LeetCode Patterns",    channel:"AlgoArena",         views:"1.5M", viewsNum:1500000, time:"2 weeks ago", duration:"6:00:00", durSec:21600, thumb:"https://picsum.photos/seed/cp12/640/360",    avatar:"https://picsum.photos/seed/av12/80/80", tags:["DSA","Competitive"],             likes:67000,  subscribers:"830K", desc:"Crack competitive programming: two pointers, sliding window, binary search, segment trees, graph algorithms (BFS/DFS/Dijkstra), and DP patterns.", rating:4.9, comments:[{id:1,user:"Harsh P",text:"Went from 3 star to 5 star on CodeChef after this!",time:"1 week ago",likes:560},{id:2,user:"Anika R",text:"DP patterns section is worth 10 books",time:"5 days ago",likes:280}] },
  { id:13, title:"Docker & Kubernetes — Containers for College Students",       channel:"DevOpsHub",         views:"980K", viewsNum:980000,  time:"5 days ago",  duration:"3:30:00", durSec:12600, thumb:"https://picsum.photos/seed/docker13/640/360", avatar:"https://picsum.photos/seed/av9/80/80",  tags:["DevOps","Backend"],              likes:43000,  subscribers:"680K", desc:"Learn Docker from zero: images, containers, volumes, networking. Then K8s: pods, deployments, services, and a real microservices deployment.", rating:4.6, comments:[{id:1,user:"Jay P",text:"Finally understand why everyone talks about Docker",time:"4 days ago",likes:190},{id:2,user:"Mira S",text:"K8s section is the most beginner-friendly I found",time:"2 days ago",likes:76}] },
  { id:14, title:"TypeScript Full Course — Types, Generics, Advanced Patterns",  channel:"DevSpark",          views:"1.3M", viewsNum:1300000, time:"1 week ago",  duration:"4:00:00", durSec:14400, thumb:"https://picsum.photos/seed/ts14/640/360",    avatar:"https://picsum.photos/seed/av3/80/80",  tags:["TypeScript","Web Dev"],          likes:55000,  subscribers:"3.2M", desc:"Go from JavaScript to TypeScript: strict types, interfaces, generics, utility types, decorators, and integrating TS with React and Node.", rating:4.7, comments:[{id:1,user:"Dev P",text:"TypeScript finally makes sense to me!",time:"6 days ago",likes:220},{id:2,user:"Sana Q",text:"Generics section changed how I write code",time:"3 days ago",likes:110}] },
  { id:15, title:"Deep Learning — CNNs, RNNs, Transformers & LLMs",            channel:"AIVault",           views:"2.1M", viewsNum:2100000, time:"3 days ago",  duration:"7:30:00", durSec:27000, thumb:"https://picsum.photos/seed/dl15/640/360",    avatar:"https://picsum.photos/seed/av4/80/80",  tags:["AI/ML","Deep Learning"],         likes:79000,  subscribers:"1.8M", desc:"Deep learning from scratch: backprop, CNNs for vision, RNNs/LSTMs for sequences, attention mechanism, transformers, and building your own mini-LLM.", rating:4.8, comments:[{id:1,user:"Arjun M",text:"Attention mechanism explanation is the best on YouTube",time:"2 days ago",likes:430},{id:2,user:"Tanya M",text:"Built a sentiment classifier after this!",time:"1 day ago",likes:185}] },
  { id:16, title:"Computer Networks — HTTP, TCP/IP, DNS, TLS Explained",        channel:"CS Academy",        views:"870K", viewsNum:870000,  time:"8 days ago",  duration:"3:45:00", durSec:13500, thumb:"https://picsum.photos/seed/cn16/640/360",    avatar:"https://picsum.photos/seed/av1/80/80",  tags:["CS Fundamentals","Interview"],   likes:34000,  subscribers:"890K", desc:"Networking for developers: OSI model, TCP/IP stack, DNS resolution, HTTP/HTTPS, TLS handshake, WebSockets, and REST vs GraphQL.", rating:4.6, comments:[{id:1,user:"Priya S",text:"Now I actually understand what happens when I type a URL!",time:"7 days ago",likes:320},{id:2,user:"Kiran B",text:"TLS handshake diagram at 2:40 is so clear",time:"4 days ago",likes:90}] },
];

const CATEGORIES = ["All","DSA","Python","JavaScript","React","Web Dev","Node.js","Backend","AI/ML","Deep Learning","System Design","SQL","C++","DevOps","Git","TypeScript","CS Fundamentals","Interview","Competitive","Beginner"];
const SORT_OPTIONS = ["Most Viewed","Most Liked","Newest","Longest","Shortest"];

const fmtNum = n => n >= 1e6 ? (n/1e6).toFixed(1)+"M" : n >= 1000 ? Math.round(n/1000)+"K" : n;
const fmtSec = s => {
  const h = Math.floor(s/3600), m = Math.floor((s%3600)/60), ss = s%60;
  return h ? `${h}:${String(m).padStart(2,"0")}:${String(ss).padStart(2,"0")}` : `${m}:${String(ss).padStart(2,"0")}`;
};
const tagColor = tag => {
  const map = {
    DSA:"#E63946", Python:"#3B82F6", JavaScript:"#F59E0B", React:"#06B6D4", "Web Dev":"#8B5CF6",
    "Node.js":"#10B981", Backend:"#6366F1", "AI/ML":"#F97316", "Deep Learning":"#EC4899",
    "System Design":"#14B8A6", SQL:"#F43F5E", "C++":"#A855F7", DevOps:"#22C55E",
    Git:"#EF4444", TypeScript:"#3B82F6", "CS Fundamentals":"#64748B", Interview:"#D97706",
    Competitive:"#7C3AED", Beginner:"#059669"
  };
  return map[tag] || "#6366F1";
};

const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080810; color: #F0F0F8; font-family: 'DM Sans', sans-serif; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: #0E0E1C; }
  ::-webkit-scrollbar-thumb { background: #1E1E3A; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #44445A; }
  input, textarea, select { font-family: 'DM Sans', sans-serif; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
  @keyframes toastIn { from { opacity:0; transform:translateY(20px) scale(.93); } to { opacity:1; transform:translateY(0) scale(1); } }
  .fade-up { animation: fadeUp .4s ease both; }
  .card-hover { transition: transform .2s, box-shadow .2s; }
  .card-hover:hover { transform: translateY(-3px); box-shadow: 0 12px 40px #00000055; }
`;

const Tag = ({ label, small }) => (
  <span style={{
    background: tagColor(label)+"22", color: tagColor(label),
    border: `1px solid ${tagColor(label)}44`,
    borderRadius: 6, padding: small ? "2px 7px" : "3px 9px",
    fontSize: small ? 11 : 12, fontWeight: 600, whiteSpace: "nowrap", letterSpacing: .3,
  }}>{label}</span>
);

const Avatar = ({ src, size = 36 }) => (
  <img src={src} alt="" style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", flexShrink: 0, background: T.card }} />
);

const Btn = ({ children, onClick, variant = "ghost", style: sx = {}, disabled }) => {
  const base = {
    cursor: disabled ? "not-allowed" : "pointer", border: "none", borderRadius: 10,
    fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 13,
    display: "inline-flex", alignItems: "center", gap: 6,
    transition: "all .18s", padding: "8px 14px", opacity: disabled ? .5 : 1, ...sx
  };
  const variants = {
    primary: { background: G.red, color: "#fff", boxShadow: "0 4px 16px #E6394430" },
    ghost:   { background: "transparent", color: T.muted, border: `1px solid ${T.border}` },
    active:  { background: T.accentDim, color: T.accent, border: `1px solid ${T.accent}44` },
    icon:    { background: T.hover, color: T.text, padding: "8px 10px" },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={!disabled ? onClick : undefined}>{children}</button>;
};

const Progress = ({ pct, height = 4 }) => (
  <div style={{ background: T.border, borderRadius: 99, overflow: "hidden", height }}>
    <div style={{ width: `${pct}%`, height: "100%", background: T.accent, borderRadius: 99, transition: "width .5s" }} />
  </div>
);

const VideoCard = ({ video, onOpen, liked, watchLater, onLike, onWL, progress }) => {
  const pct = progress ? (progress / video.durSec) * 100 : 0;
  return (
    <div className="card-hover fade-up" style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 16, overflow: "hidden", cursor: "pointer", display: "flex", flexDirection: "column" }}>
      <div style={{ position: "relative" }} onClick={() => onOpen(video)}>
        <img src={video.thumb} alt={video.title} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }} />
        <span style={{ position: "absolute", bottom: 8, right: 8, background: "#000000CC", color: "#fff", fontSize: 12, fontWeight: 700, padding: "2px 7px", borderRadius: 6 }}>
          {video.duration}
        </span>
        {pct > 0 && <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}><Progress pct={pct} height={3} /></div>}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,#00000066,transparent)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity .2s" }}
          onMouseEnter={e => e.currentTarget.style.opacity = 1}
          onMouseLeave={e => e.currentTarget.style.opacity = 0}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#000000AA", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 20, marginLeft: 4 }}>▶</span>
          </div>
        </div>
      </div>
      <div style={{ padding: "12px 14px 14px", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <Avatar src={video.avatar} size={34} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div onClick={() => onOpen(video)} style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, lineHeight: 1.35, color: T.text, cursor: "pointer", marginBottom: 4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {video.title}
            </div>
            <div style={{ fontSize: 12, color: T.muted }}>{video.channel}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {video.tags.slice(0, 2).map(t => <Tag key={t} label={t} small />)}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
          <span style={{ fontSize: 12, color: T.dim }}>{video.views} views · {video.time}</span>
          <div style={{ display: "flex", gap: 4 }}>
            <button onClick={e => { e.stopPropagation(); onLike(video.id); }}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 15, padding: "2px 4px", color: liked ? T.accent : T.dim, transition: "color .15s" }}>
              {liked ? "❤️" : "🤍"}
            </button>
            <button onClick={e => { e.stopPropagation(); onWL(video.id); }}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 15, padding: "2px 4px", color: watchLater ? T.gold : T.dim }}>
              🔖
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const NAV_ITEMS = [
  { icon:"🏠", label:"Home",        page:"home" },
  { icon:"🔥", label:"Trending",    page:"trending" },
  { icon:"❤️", label:"Liked",       page:"liked" },
  { icon:"🔖", label:"Watch Later", page:"watchlater" },
  { icon:"📚", label:"Library",     page:"library" },
  { icon:"📋", label:"Playlists",   page:"playlists" },
];

const Sidebar = ({ page, setPage, open, likedCount, wlCount }) => {
  const counts = { liked: likedCount, watchlater: wlCount };
  return (
    <div style={{ width: open ? 220 : 70, flexShrink: 0, background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", padding: "16px 0", gap: 2, transition: "width .25s", overflow: "hidden" }}>
      {NAV_ITEMS.map(item => {
        const active = page === item.page;
        return (
          <button key={item.page} onClick={() => setPage(item.page)} style={{
            background: active ? T.accentDim : "transparent", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 12,
            padding: open ? "11px 20px" : "11px 0", justifyContent: open ? "flex-start" : "center",
            color: active ? T.accent : T.muted, fontFamily: "'DM Sans',sans-serif",
            fontWeight: active ? 600 : 400, fontSize: 14, transition: "all .15s",
            borderLeft: active ? `3px solid ${T.accent}` : "3px solid transparent",
            borderRadius: "0 8px 8px 0", marginRight: 8,
          }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
            {open && (
              <span style={{ whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6 }}>
                {item.label}
                {counts[item.page] > 0 && (
                  <span style={{ background: T.accent, color: "#fff", borderRadius: 99, fontSize: 11, fontWeight: 700, padding: "1px 7px" }}>{counts[item.page]}</span>
                )}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

const Toast = ({ msg }) => msg ? (
  <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: T.card, border: `1px solid ${T.border}`, color: T.text, padding: "12px 22px", borderRadius: 14, fontSize: 14, fontWeight: 500, boxShadow: "0 8px 32px #00000088", zIndex: 9999, animation: "toastIn .3s ease", display: "flex", alignItems: "center", gap: 8 }}>
    {msg}
  </div>
) : null;

const Empty = ({ icon, title, sub }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 24px", gap: 12, animation: "fadeUp .4s ease" }}>
    <div style={{ fontSize: 56 }}>{icon}</div>
    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 20, color: T.text }}>{title}</div>
    <div style={{ fontSize: 14, color: T.muted, textAlign: "center", maxWidth: 320 }}>{sub}</div>
  </div>
);

const VideoPage = ({ video, liked, wl, subscribed, comments, onLike, onWL, onSubscribe, onComment, progress, onSeek, isPlaying, onPlayPause, volume, onVolume, relatedVideos, onOpenRelated }) => {
  const [commentText, setCommentText] = useState("");
  const pct = (progress / video.durSec) * 100;
  return (
    <div style={{ display: "flex", gap: 24, padding: "24px 28px", maxWidth: 1400, margin: "0 auto", animation: "fadeUp .35s ease" }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ borderRadius: 16, overflow: "hidden", background: "#000", position: "relative", aspectRatio: "16/9" }}>
          <img src={video.thumb} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: isPlaying ? "none" : "brightness(.55)" }} />
          {!isPlaying && (
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} onClick={onPlayPause}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(0,0,0,.7)", border: "2px solid #ffffff55", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 28, marginLeft: 6 }}>▶</span>
              </div>
            </div>
          )}
          {isPlaying && <div style={{ position: "absolute", inset: 0, cursor: "pointer" }} onClick={onPlayPause} />}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,#000000DD)", padding: "24px 16px 14px" }}>
            <input type="range" min={0} max={100} value={pct} onChange={e => onSeek(+e.target.value)}
              style={{ width: "100%", accentColor: T.accent, cursor: "pointer", marginBottom: 10, display: "block" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={onPlayPause} style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer", padding: 0 }}>
                {isPlaying ? "⏸" : "▶"}
              </button>
              <span style={{ fontSize: 13, color: "#ccc" }}>{fmtSec(Math.floor(progress))} / {video.duration}</span>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14 }}>🔊</span>
                <input type="range" min={0} max={100} value={volume} onChange={e => onVolume(+e.target.value)}
                  style={{ width: 80, accentColor: T.accent, cursor: "pointer" }} />
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, lineHeight: 1.35, color: T.text, marginBottom: 12 }}>{video.title}</h1>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
            <span style={{ fontSize: 13, color: T.muted }}>{video.views} views · {video.time}</span>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{video.tags.map(t => <Tag key={t} label={t} small />)}</div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <Btn variant={liked ? "active" : "ghost"} onClick={() => onLike(video.id)}>❤️ {fmtNum(video.likes + (liked ? 1 : 0))}</Btn>
              <Btn variant={wl ? "active" : "ghost"} onClick={() => onWL(video.id)}>{wl ? "🔖 Saved" : "🔖 Save"}</Btn>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", background: T.card, borderRadius: 14, border: `1px solid ${T.border}`, marginBottom: 18 }}>
            <Avatar src={video.avatar} size={46} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: T.text, fontFamily: "'Syne',sans-serif" }}>{video.channel}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{video.subscribers} subscribers</div>
            </div>
            <Btn variant={subscribed ? "active" : "primary"} style={{ marginLeft: "auto" }} onClick={() => onSubscribe(video.channel)}>
              {subscribed ? "✓ Subscribed" : "🔔 Subscribe"}
            </Btn>
          </div>

          <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 18 }}>
            <div style={{ fontSize: 14, color: T.muted, lineHeight: 1.7 }}>{video.desc}</div>
            <div style={{ marginTop: 12, display: "flex", gap: 8, itemsAlign: "center" }}>
              <span style={{ fontSize: 13, color: T.gold }}>{"★".repeat(Math.floor(video.rating))}</span>
              <span style={{ fontSize: 13, color: T.text, fontWeight: 700 }}>{video.rating}</span>
              <span style={{ fontSize: 12, color: T.muted }}>/ 5.0</span>
            </div>
          </div>

          <div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: T.text, marginBottom: 14 }}>💬 {comments.length} Comments</h3>
            <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: G.red, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>U</div>
              <div style={{ flex: 1, display: "flex", gap: 8 }}>
                <input value={commentText} onChange={e => setCommentText(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && commentText.trim()) { onComment(commentText); setCommentText(""); } }}
                  placeholder="Add a comment…"
                  style={{ flex: 1, background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "9px 14px", color: T.text, fontSize: 13, outline: "none" }} />
                <Btn variant="primary" onClick={() => { if (commentText.trim()) { onComment(commentText); setCommentText(""); } }} disabled={!commentText.trim()}>Post</Btn>
              </div>
            </div>
            {comments.map(c => (
              <div key={c.id} style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: T.hover, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0, color: T.muted }}>{c.user[0]}</div>
                <div>
                  <div style={{ display: "flex", gap: 8, alignItems: "baseline", marginBottom: 3 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{c.user}</span>
                    <span style={{ fontSize: 11, color: T.dim }}>{c.time}</span>
                  </div>
                  <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.5 }}>{c.text}</div>
                  <div style={{ fontSize: 12, color: T.dim, marginTop: 4 }}>👍 {c.likes}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ width: 360, flexShrink: 0 }}>
        <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: T.text, marginBottom: 14 }}>
          <span style={{ color: T.accent }}>▶</span> Up Next
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {relatedVideos.map(v => (
            <div key={v.id} className="card-hover" onClick={() => onOpenRelated(v)}
              style={{ display: "flex", gap: 10, cursor: "pointer", background: T.card, borderRadius: 12, overflow: "hidden", border: `1px solid ${T.border}` }}>
              <div style={{ position: "relative", flexShrink: 0 }}>
                <img src={v.thumb} alt="" style={{ width: 140, height: 80, objectFit: "cover", display: "block" }} />
                <span style={{ position: "absolute", bottom: 4, right: 4, background: "#000000CC", color: "#fff", fontSize: 10, fontWeight: 700, padding: "1px 5px", borderRadius: 4 }}>{v.duration}</span>
              </div>
              <div style={{ padding: "8px 10px 8px 0", flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.text, lineHeight: 1.35, marginBottom: 4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{v.title}</div>
                <div style={{ fontSize: 11, color: T.muted }}>{v.channel}</div>
                <div style={{ fontSize: 11, color: T.dim, marginTop: 2 }}>{v.views} views</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PlaylistsPage = ({ playlists, onCreate, openVideo }) => {
  const [name, setName] = useState("");
  const [openId, setOpenId] = useState(null);
  return (
    <div style={{ padding: "28px 32px", animation: "fadeUp .4s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 24, color: T.text }}>📋 My Playlists</h2>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="New playlist name…"
            onKeyDown={e => { if (e.key === "Enter" && name.trim()) { onCreate(name); setName(""); } }}
            style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 14px", color: T.text, fontSize: 13, outline: "none", width: 200 }} />
          <Btn variant="primary" onClick={() => { if (name.trim()) { onCreate(name); setName(""); } }}>+ Create</Btn>
        </div>
      </div>
      {playlists.length === 0
        ? <Empty icon="📋" title="No playlists yet" sub="Create your first playlist to organise your learning." />
        : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {playlists.map(pl => (
              <div key={pl.id} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 16, overflow: "hidden" }}>
                <div onClick={() => setOpenId(openId === pl.id ? null : pl.id)}
                  style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", userSelect: "none" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: G.red, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📋</div>
                  <div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: T.text }}>{pl.name}</div>
                    <div style={{ fontSize: 13, color: T.muted }}>{pl.videoIds.length} video{pl.videoIds.length !== 1 ? "s" : ""}</div>
                  </div>
                  <span style={{ marginLeft: "auto", color: T.dim, fontSize: 18 }}>{openId === pl.id ? "▲" : "▼"}</span>
                </div>
                {openId === pl.id && (
                  <div style={{ borderTop: `1px solid ${T.border}`, padding: "12px 20px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
                    {pl.videoIds.length === 0
                      ? <div style={{ color: T.dim, fontSize: 13 }}>No videos yet.</div>
                      : pl.videoIds.map(vid => {
                          const v = ALL_VIDEOS.find(x => x.id === vid);
                          if (!v) return null;
                          return (
                            <div key={vid} onClick={() => openVideo(v)} className="card-hover"
                              style={{ display: "flex", gap: 12, cursor: "pointer", borderRadius: 10, padding: 8, background: T.hover }}>
                              <img src={v.thumb} alt="" style={{ width: 110, height: 62, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
                              <div>
                                <div style={{ fontSize: 13, fontWeight: 600, color: T.text, lineHeight: 1.4, marginBottom: 4 }}>{v.title}</div>
                                <div style={{ fontSize: 12, color: T.muted }}>{v.channel} · {v.views} views</div>
                              </div>
                            </div>
                          );
                        })
                    }
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      }
    </div>
  );
};

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Most Viewed");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [likedVideos, setLikedVideos] = useState(new Set());
  const [watchLater, setWatchLater] = useState(new Set());
  const [subscribed, setSubscribed] = useState(new Set());
  const [watchHistory, setWatchHistory] = useState([]);
  const [comments, setComments] = useState(() => Object.fromEntries(ALL_VIDEOS.map(v => [v.id, [...v.comments]])));
  const [progress, setProgress] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [videoProgress, setVideoProgress] = useState(0);
  const [playlists, setPlaylists] = useState([
    { id:1, name:"Placement Prep",  videoIds:[1,6,10,16,12] },
    { id:2, name:"Full Stack Dev",  videoIds:[3,5,8,11,14] },
    { id:3, name:"AI & ML Track",   videoIds:[4,15] },
  ]);
  const [toast, setToast] = useState(null);
  const intervalRef = useRef(null);

  const notify = useCallback(msg => { setToast(msg); setTimeout(() => setToast(null), 2400); }, []);

  useEffect(() => {
    if (isPlaying && selectedVideo) {
      intervalRef.current = setInterval(() => {
        setVideoProgress(p => {
          const next = Math.min(p + 100 / selectedVideo.durSec, 100);
          setProgress(prev => ({ ...prev, [selectedVideo.id]: Math.floor((next / 100) * selectedVideo.durSec) }));
          if (next >= 100) { setIsPlaying(false); return 100; }
          return next;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, selectedVideo]);

  const openVideo = v => {
    setSelectedVideo(v);
    setPage("video");
    const prev = progress[v.id] || 0;
    setVideoProgress((prev / v.durSec) * 100);
    setIsPlaying(false);
    setWatchHistory(h => [v, ...h.filter(x => x.id !== v.id)].slice(0, 30));
  };

  const navTo = p => { setPage(p); setSelectedVideo(null); setIsPlaying(false); };

  const toggleLike = id => setLikedVideos(prev => {
    const s = new Set(prev);
    if (s.has(id)) { s.delete(id); notify("Removed from liked"); }
    else { s.add(id); notify("❤️ Added to liked"); }
    return s;
  });

  const toggleWL = id => setWatchLater(prev => {
    const s = new Set(prev);
    if (s.has(id)) { s.delete(id); notify("Removed from Watch Later"); }
    else { s.add(id); notify("🔖 Saved to Watch Later"); }
    return s;
  });

  const toggleSub = ch => setSubscribed(prev => {
    const s = new Set(prev);
    if (s.has(ch)) { 
      s.delete(ch); 
      notify(`Unsubscribed from ${ch}`); 
    }
    else { 
      s.add(ch); 
      notify(`🔔 Subscribed to ${ch}`); 
    }
    return s;
  });

  const addComment = (videoId, text) => {
    setComments(prev => ({ ...prev, [videoId]: [{ id: Date.now(), user: "You", text, time: "Just now", likes: 0 }, ...prev[videoId]] }));
    notify("💬 Comment posted!");
  };

  const createPlaylist = name => {
    setPlaylists(p => [...p, { id: Date.now(), name, videoIds: [] }]);
    notify("📋 Playlist created!");
  };

  const getFilteredVideos = () => {
    let vids = [...ALL_VIDEOS];
    if (page === "liked")      return vids.filter(v => likedVideos.has(v.id));
    if (page === "watchlater") return vids.filter(v => watchLater.has(v.id));
    if (page === "library")    return watchHistory;
    if (page === "trending")   return [...vids].sort((a, b) => b.viewsNum - a.viewsNum);
    if (activeCategory !== "All") vids = vids.filter(v => v.tags.includes(activeCategory));
    if (search) vids = vids.filter(v =>
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.channel.toLowerCase().includes(search.toLowerCase()) ||
      v.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    );
    if (sortBy === "Most Viewed") vids.sort((a, b) => b.viewsNum - a.viewsNum);
    else if (sortBy === "Most Liked") vids.sort((a, b) => b.likes - a.likes);
    else if (sortBy === "Longest")    vids.sort((a, b) => b.durSec - a.durSec);
    else if (sortBy === "Shortest")   vids.sort((a, b) => a.durSec - b.durSec);
    return vids;
  };

  const pageTitles = { home:"🏠 Home", trending:"🔥 Trending", liked:"❤️ Liked Videos", watchlater:"🔖 Watch Later", library:"📚 Watch History", playlists:"📋 Playlists" };
  const relatedVideos = selectedVideo ? ALL_VIDEOS.filter(v => v.id !== selectedVideo.id && v.tags.some(t => selectedVideo.tags.includes(t))).slice(0, 8) : [];
  const displayedVideos = getFilteredVideos();

  return (
    <>
      <style>{globalCSS}</style>
      <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>

        {/* TOPBAR */}
        <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 14, padding: "0 18px", height: 58, flexShrink: 0, zIndex: 200 }}>
          <button onClick={() => setSidebarOpen(o => !o)}
            style={{ background: "none", border: "none", color: T.muted, fontSize: 22, cursor: "pointer", padding: "4px 6px", lineHeight: 1 }}>☰</button>
          <div onClick={() => navTo("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 2, userSelect: "none" }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, color: T.text }}>Aditya</span>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, color: T.accent }}>Codes</span>
            <span style={{ fontSize: 18, marginLeft: 4 }}>🚀</span>
          </div>
          <div style={{ flex: 1, maxWidth: 520, margin: "0 auto", display: "flex" }}>
            <input value={search} onChange={e => { setSearch(e.target.value); if (page !== "home") navTo("home"); }}
              placeholder="Search lectures, topics, channels…"
              onKeyDown={e => e.key === "Enter" && navTo("home")}
              style={{ flex: 1, background: T.card, border: `1px solid ${T.border}`, borderRadius: "24px 0 0 24px", padding: "8px 18px", fontSize: 13, color: T.text, outline: "none" }}
              onFocus={e => e.target.style.borderColor = T.accent}
              onBlur={e => e.target.style.borderColor = T.border}
            />
            <button onClick={() => navTo("home")}
              style={{ background: T.card, border: `1px solid ${T.border}`, borderLeft: "none", borderRadius: "0 24px 24px 0", padding: "8px 16px", color: T.muted, cursor: "pointer", fontSize: 15 }}>🔍</button>
          </div>
          {page === "video" && selectedVideo && (
            <Btn variant="ghost" onClick={() => navTo("home")} style={{ marginLeft: "auto" }}>← Back</Btn>
          )}
        </div>

        {/* BODY */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          <Sidebar page={page === "video" ? "home" : page} setPage={navTo} open={sidebarOpen} likedCount={likedVideos.size} wlCount={watchLater.size} />

          <div style={{ flex: 1, overflowY: "auto" }}>
            {page === "video" && selectedVideo ? (
              <VideoPage
                video={selectedVideo}
                liked={likedVideos.has(selectedVideo.id)}
                wl={watchLater.has(selectedVideo.id)}
                subscribed={subscribed.has(selectedVideo.channel)}
                comments={comments[selectedVideo.id] || []}
                onLike={toggleLike}
                onWL={toggleWL}
                onSubscribe={toggleSub}
                onComment={text => addComment(selectedVideo.id, text)}
                progress={progress[selectedVideo.id] || 0}
                onSeek={pct => {
                  const s = Math.floor((pct / 100) * selectedVideo.durSec);
                  setProgress(p => ({ ...p, [selectedVideo.id]: s }));
                  setVideoProgress(pct);
                }}
                isPlaying={isPlaying}
                onPlayPause={() => setIsPlaying(p => !p)}
                volume={volume}
                onVolume={setVolume}
                relatedVideos={relatedVideos}
                onOpenRelated={openVideo}
              />
            ) : page === "playlists" ? (
              <PlaylistsPage playlists={playlists} onCreate={createPlaylist} openVideo={openVideo} />
            ) : (
              <div style={{ padding: "20px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
                  <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: T.text }}>
                    {pageTitles[page] || "🏠 Home"}
                    <span style={{ fontWeight: 400, fontSize: 14, color: T.muted, marginLeft: 10 }}>
                      {displayedVideos.length} video{displayedVideos.length !== 1 ? "s" : ""}
                    </span>
                  </h2>
                  {(page === "home" || page === "trending") && (
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: T.muted }}>Sort:</span>
                      <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                        style={{ background: T.card, border: `1px solid ${T.border}`, color: T.text, borderRadius: 8, padding: "6px 10px", fontSize: 13, outline: "none", cursor: "pointer" }}>
                        {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  )}
                </div>

                {page === "home" && (
                  <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12, marginBottom: 16, scrollbarWidth: "none" }}>
                    {CATEGORIES.map(c => (
                      <button key={c} onClick={() => setActiveCategory(c)} style={{
                        flexShrink: 0, padding: "6px 14px", borderRadius: 24, border: "none", cursor: "pointer",
                        fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans',sans-serif", transition: "all .15s",
                        background: activeCategory === c ? T.accent : T.card,
                        color: activeCategory === c ? "#fff" : T.muted,
                        boxShadow: activeCategory === c ? "0 4px 14px #E6394440" : "none",
                      }}>{c}</button>
                    ))}
                  </div>
                )}

                {displayedVideos.length === 0 ? (
                  <Empty
                    icon={page === "liked" ? "❤️" : page === "watchlater" ? "🔖" : page === "library" ? "📚" : "🔍"}
                    title={page === "liked" ? "No liked videos yet" : page === "watchlater" ? "Watch Later is empty" : page === "library" ? "No history yet" : "No results found"}
                    sub={page === "liked" ? "Like videos to save them here." : page === "watchlater" ? "Save videos to watch them later." : page === "library" ? "Start watching to see history here." : `No videos match "${search}".`}
                  />
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: 20 }}>
                    {displayedVideos.map((v, i) => (
                      <div key={v.id} style={{ animationDelay: `${i * 0.04}s` }}>
                        <VideoCard
                          video={v}
                          onOpen={openVideo}
                          liked={likedVideos.has(v.id)}
                          watchLater={watchLater.has(v.id)}
                          onLike={toggleLike}
                          onWL={toggleWL}
                          progress={progress[v.id] || 0}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Toast msg={toast} />
    </>
  );
}