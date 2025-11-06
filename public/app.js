const apiBase = '/api';

async function fetchProjects(){
  const res = await fetch(apiBase + '/projects');
  const data = await res.json();
  const container = document.getElementById('projects');
  container.innerHTML = '';
  if(data.length===0) container.innerHTML = '<p class="text-muted">No projects yet.</p>';
  data.forEach(p => {
    const div = document.createElement('div');
    div.className = 'border rounded p-2 mb-2';
    const progress = Math.min(100, Math.round((p.raised / p.goal) * 100));
    div.innerHTML = `
      <div class="d-flex justify-content-between">
        <div><strong>${escapeHtml(p.title)}</strong><div class="text-muted">${escapeHtml(p.description)}</div></div>
        <div>
          <button class="btn btn-sm btn-success me-1" onclick="openInvest('${p._id}')">Invest</button>
          <button class="btn btn-sm btn-danger" onclick="deleteProject('${p._id}')">Delete</button>
        </div>
      </div>
      <div class="mt-2">
        <div class="progress" style="height:12px"><div class="progress-bar" role="progressbar" style="width:${progress}%" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">${progress}%</div></div>
        <div class="mt-1 small">Raised: ₹${p.raised} / ₹${p.goal}</div>
      </div>
    `;
    container.appendChild(div);
  });
}

function escapeHtml(s){ if(!s) return ''; return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

document.getElementById('createBtn').addEventListener('click', async ()=>{
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  const goal = Number(document.getElementById('goal').value);
  const msg = document.getElementById('msg');
  msg.innerText = '';
  if(!title || !goal){ msg.innerHTML = '<span class="text-danger">Title and goal are required.</span>'; return; }
  const res = await fetch(apiBase + '/projects', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({title, description, goal}) });
  if(res.ok){ document.getElementById('title').value=''; document.getElementById('description').value=''; document.getElementById('goal').value=''; msg.innerHTML = '<span class="text-success">Project created.</span>'; fetchProjects(); } else { const err = await res.json(); msg.innerHTML = '<span class="text-danger">'+(err.error||'Error')+'</span>'; }
});

document.getElementById('refreshBtn').addEventListener('click', fetchProjects);

async function deleteProject(id){
  if(!confirm('Delete this project?')) return;
  const res = await fetch(apiBase + '/projects/' + id, { method:'DELETE' });
  if(res.ok) fetchProjects();
  else alert('Delete failed');
}

function openInvest(id){
  const amount = prompt('Enter amount to invest (₹)');
  const v = Number(amount);
  if(!v || v<=0) return alert('Invalid amount');
  invest(id, v);
}

async function invest(id, amount){
  const res = await fetch(apiBase + '/projects/' + id + '/invest', {
    method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ amount })
  });
  if(res.ok) fetchProjects();
  else alert('Investment failed');
}

// initial load
fetchProjects();
