// دادهٔ نمونه (شبیه‌سازی شده)
const sampleMatches = [
  { id:1, league:"UEFA Champions League", time:"45'", status:"live", home:"Real Madrid", away:"Liverpool", homeScore:1, awayScore:0, stadium:"Santiago Bernabéu" },
  { id:2, league:"Premier League", time:"FT", status:"finished", home:"Chelsea", away:"Arsenal", homeScore:2, awayScore:2, stadium:"Stamford Bridge" },
  { id:3, league:"La Liga", time:"12:20", status:"upcoming", home:"Barcelona", away:"Atletico", homeScore:null, awayScore:null, stadium:"Camp Nou" },
  { id:4, league:"Serie A", time:"23'", status:"live", home:"Juventus", away:"Inter", homeScore:0, awayScore:1, stadium:"Allianz Stadium" }
];

const sampleTeams = [
  {name:"Real Madrid", logo:"https://via.placeholder.com/64?text=RM"},
  {name:"Liverpool", logo:"https://via.placeholder.com/64?text=LI"},
  {name:"Barcelona", logo:"https://via.placeholder.com/64?text=BA"},
  {name:"Arsenal", logo:"https://via.placeholder.com/64?text=AR"}
];

const leagues = [...new Set(sampleMatches.map(m=>m.league))];

// رندر لیگ‌ها در سایدبار
function renderLeagues(){
  const ul = document.getElementById('leagueList');
  ul.innerHTML = '';
  leagues.forEach((l,idx)=>{
    const li = document.createElement('li');
    li.textContent = l;
    if(idx===0) li.classList.add('active');
    li.onclick = () => {
      document.querySelectorAll('#leagueList li').forEach(n=>n.classList.remove('active'));
      li.classList.add('active');
      filterByLeague(l);
    }
    ul.appendChild(li);
  });
}

// فیلتر کردن مسابقات بر حسب لیگ
function filterByLeague(league){
  const list = sampleMatches.filter(m=>m.league===league);
  renderMatches(list, 'matches');
}

// رندر کارت‌های مسابقه برای یک کانتینر مشخص
function renderMatches(list, containerId){
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  const tpl = document.getElementById('matchTpl');
  list.forEach(m=>{
    const el = tpl.content.cloneNode(true);
    el.querySelector('.league-name').textContent = m.league;
    el.querySelector('.time-badge').textContent = (m.status === 'live') ? `زنده ${m.time}` : (m.status === 'finished' ? 'پایان' : m.time);
    el.querySelector('.team-home .team-name').textContent = m.home;
    el.querySelector('.team-away .team-name').textContent = m.away;
    el.querySelector('.team-home .logo').src = `https://via.placeholder.com/64?text=${encodeURIComponent(m.home.split(' ')[0].slice(0,2))}`;
    el.querySelector('.team-away .logo').src = `https://via.placeholder.com/64?text=${encodeURIComponent(m.away.split(' ')[0].slice(0,2))}`;
    el.querySelector('.score').textContent = (m.homeScore===null) ? '-' : `${m.homeScore}  -  ${m.awayScore}`;
    el.querySelector('.match-meta').textContent = `ورزشگاه: ${m.stadium}`;
    // کلیک برای جزئیات (نمایش alert ساده)
    el.querySelector('.match-card').addEventListener('click',()=> {
      alert(`جزئیات بازی:\n${m.home} vs ${m.away}\nوضعیت: ${m.status}\nزمان: ${m.time}`);
    });
    container.appendChild(el);
  });
}

// رندر همهٔ بازی‌ها (صفحه matches)
function renderAllMatches(){
  renderMatches(sampleMatches, 'allMatches');
}

// رندر تیم‌ها
function renderTeams(){
  const el = document.getElementById('teams');
  el.innerHTML = '';
  sampleTeams.forEach(t=>{
    const card = document.createElement('div');
    card.className = 'team-card';
    card.innerHTML = `<img src="${t.logo}" alt="${t.name}"><div><div style="font-weight:700">${t.name}</div><div style="font-size:13px;color:#9aa7b2">لیگ: مثال</div></div>`;
    el.appendChild(card);
  });
}

// رندر برترین گل‌زنان نمونه
function renderTopScorers(){
  const ol = document.getElementById('topScorers');
  ol.innerHTML = '';
  ['کریستیانو رونالدو','لیونل مسی','کریم بنزما'].forEach(n=>{
    const li = document.createElement('li');
    li.textContent = n;
    ol.appendChild(li);
  });
}

// تب‌بندی
document.querySelectorAll('.tab').forEach(btn=>{
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    document.getElementById('page-'+tab).classList.add('active');
  });
});

// جستجو ساده
document.getElementById('search').addEventListener('input', (e)=>{
  const q = e.target.value.trim().toLowerCase();
  if(!q) {
    filterByLeague(leagues[0]);
    renderAllMatches();
    return;
  }
  const filtered = sampleMatches.filter(m=> m.home.toLowerCase().includes(q) || m.away.toLowerCase().includes(q) || m.league.toLowerCase().includes(q));
  renderMatches(filtered, 'matches');
  renderMatches(filtered, 'allMatches');
});

// init
renderLeagues();
filterByLeague(leagues[0]);
renderAllMatches();
renderTeams();
renderTopScorers();
