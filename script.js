async function fetchListings(city='') {
  const base = window.API_BASE || '';
  const url = base + '/api/listings?city=' + encodeURIComponent(city);
  try {
    const res = await fetch(url);
    const data = await res.json();
    renderListings(data.listings || []);
  } catch (e) {
    renderListings([
      {name:'Community Park Meetup', city: city || 'Your Area', distance: '1.2 km'},
      {name:'Cafe Corner Group Hug', city: city || 'Your Area', distance: '2.8 km'}
    ]);
  }
}
function renderListings(listings){
  const ul = document.getElementById('results');
  ul.innerHTML = '';
  listings.forEach(item=>{
    const li = document.createElement('li');
    li.innerHTML = `<div><b>${item.name}</b><div class='tiny'>${item.city} • ${item.distance||''}</div></div>
                    <button class='secondary' onclick='openConsent()'>Request</button>`;
    ul.appendChild(li);
  });
}
function openConsent(){ document.getElementById('consentModal').classList.remove('hidden'); }
function closeConsent(){ document.getElementById('consentModal').classList.add('hidden'); }
document.getElementById('btnSearch').addEventListener('click',()=>{
  const city = document.getElementById('city').value.trim();
  fetchListings(city);
});
document.getElementById('closeConsent').addEventListener('click', closeConsent);
document.getElementById('acceptConsent').addEventListener('click', ()=>{
  alert('Consent recorded. You can proceed to chat when backend is connected.');
  closeConsent();
});
document.getElementById('fraudForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const issue = document.getElementById('fraudText').value.trim();
  if(!issue) return;
  try {
    const res = await fetch((window.API_BASE||'') + '/api/fraud-report', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ issue })
    });
    const data = await res.json();
    alert(data.message || 'Submitted');
  } catch(e){
    alert('Submitted (offline demo). In production, this reaches our advocate panel.');
  }
});
fetchListings();
