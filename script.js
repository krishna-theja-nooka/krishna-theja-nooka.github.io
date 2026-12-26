const navToggle = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
navToggle?.addEventListener('click', () => {
  const open = mobileNav.hasAttribute('hidden');
  mobileNav.toggleAttribute('hidden', !open);
  navToggle.setAttribute('aria-expanded', String(open));
});
mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.setAttribute('hidden', '');
  navToggle.setAttribute('aria-expanded', 'false');
}));
const filters = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(other => { other.classList.toggle('active', other === button); other.setAttribute('aria-pressed', String(other === button)); });
  const selected = button.dataset.filter;
  projectCards.forEach(card => { card.hidden = selected !== 'all' && !card.dataset.cats.split(' ').includes(selected); });
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Interactive 1-to-N / N-to-1 architecture map.
const systemBoard = document.querySelector('.system-board');
const nodeDetails = {
  model: ['Models & Deep Learning', 'Build and evaluate ML and deep learning models, explore Hugging Face Transformers, and bring inference into applications.'],
  agents: ['Agents & Retrieval', 'Combine RAG, knowledge grounding, LangGraph orchestration, controlled tools, and multi-agent workflows with evaluations.'],
  backend: ['Backend & Data', 'Connect Python, SQL, Java, Ruby on Rails and data services behind secure APIs and practical workflows.'],
  frontend: ['Frontend & Product', 'Turn AI capabilities into usable experiences with React, Next.js, TypeScript and responsive interfaces.'],
  cloud: ['Cloud & Delivery', 'Package, deploy and monitor applications using AWS, Azure, GCP, Docker, GitHub Actions, Supabase and Vercel.']
};
function selectNode(node) {
  const buttons = [...document.querySelectorAll('.system-node')];
  buttons.forEach((button, index) => {
    const active = button.dataset.node === node;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
    document.querySelector('.wire-' + index)?.classList.toggle('is-active', active);
  });
  document.getElementById('detail-name').textContent = nodeDetails[node][0];
  document.getElementById('detail-text').textContent = nodeDetails[node][1];
}
document.querySelectorAll('.system-node').forEach(button => {
  button.addEventListener('click', () => selectNode(button.dataset.node));
  button.addEventListener('mouseenter', () => selectNode(button.dataset.node));
  button.addEventListener('focus', () => selectNode(button.dataset.node));
});
document.querySelectorAll('.mode-btn').forEach(button => button.addEventListener('click', () => {
  const mode = button.dataset.mode;
  systemBoard.dataset.mode = mode;
  document.querySelectorAll('.mode-btn').forEach(item => {
    const active = item === button;
    item.classList.toggle('is-selected', active);
    item.setAttribute('aria-pressed', String(active));
  });
  document.getElementById('hub-overline').textContent = mode === 'expand' ? 'START WITH' : 'DELIVER';
  document.getElementById('hub-title').textContent = mode === 'expand' ? 'ONE IDEA' : 'ONE PRODUCT';
  document.getElementById('hub-caption').textContent = mode === 'expand' ? 'A useful AI product' : 'Built from many technologies';
}));
selectNode('model');

// v4: Tooltip details for the ORIGINAL circular illustration.
const heroMap = document.getElementById('hero-ai-map');
if (heroMap) {
  const panel = document.getElementById('hero-hover-panel');
  const title = document.getElementById('hero-hover-title');
  const tools = document.getElementById('hero-hover-tools');
  const library = {
    engineering: ['AI Engineering', ['Python', 'FastAPI', 'React', 'Next.js', 'AWS', 'Azure', 'GCP']],
    agents: ['Agent Systems & LLMs', ['LangGraph', 'LangChain', 'MCP', 'OpenAI', 'Codex', 'Claude', 'Claude Code', 'Hugging Face']],
    rag: ['RAG & Evaluation', ['pgvector', 'FAISS', 'Embeddings', 'Hybrid Search', 'MLflow', 'Pytest']],
    ml: ['ML & Deep Learning', ['PyTorch', 'TensorFlow', 'Transformers', 'scikit-learn', 'PySpark', 'SQL']]
  };
  const hotspots = [...heroMap.querySelectorAll('.hero-hotspot')];
  let pinned = false;
  function show(node) {
    const record = library[node.dataset.hero];
    if (!record) return;
    title.textContent = record[0];
    tools.replaceChildren(...record[1].map(name => {
      const chip = document.createElement('span');
      chip.className = 'tool-chip';
      chip.textContent = name;
      return chip;
    }));
    hotspots.forEach(item => item.setAttribute('aria-expanded', String(item === node)));
    panel.classList.add('is-visible');
    panel.setAttribute('aria-hidden', 'false');
  }
  function hide() {
    if (pinned) return;
    panel.classList.remove('is-visible');
    panel.setAttribute('aria-hidden', 'true');
    hotspots.forEach(item => item.setAttribute('aria-expanded', 'false'));
  }
  hotspots.forEach(node => {
    node.addEventListener('mouseenter', () => { if (!pinned) show(node); });
    node.addEventListener('focus', () => { if (!pinned) show(node); });
    node.addEventListener('click', () => { pinned = !pinned || node.getAttribute('aria-expanded') !== 'true'; if (pinned) show(node); else hide(); });
  });
  heroMap.addEventListener('mouseleave', () => { pinned = false; hide(); });
  heroMap.addEventListener('focusout', event => {
    if (!heroMap.contains(event.relatedTarget)) hide();
  });
  document.addEventListener('pointerdown', event => {
    if (!heroMap.contains(event.target)) { pinned = false; hide(); }
  });
}


// Draw the architecture wires between the hub and each node, wherever the layout puts them.
{
  const wires = document.querySelector('.system-wires');
  const hub = document.querySelector('.system-hub');
  const draw = () => {
    if (!systemBoard || !wires) return;
    const b = systemBoard.getBoundingClientRect(), h = hub.getBoundingClientRect();
    if (!b.width) return;
    wires.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    wires.style.transform = 'none';
    document.querySelectorAll('.system-node').forEach((node, i) => {
      const n = node.getBoundingClientRect(), right = n.left > h.left;
      const x1 = (right ? h.right : h.left) - b.left, y1 = h.top + h.height / 2 - b.top;
      const x2 = (right ? node.offsetLeft : node.offsetLeft + node.offsetWidth), y2 = n.top + n.height / 2 - b.top;
      const m = (x1 + x2) / 2;
      wires.querySelector('.wire-' + i)?.setAttribute('d', `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`);
    });
  };
  new ResizeObserver(draw).observe(systemBoard);
  document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => requestAnimationFrame(draw)));
  document.fonts?.ready.then(draw);
}

// Demo player. To add a project: put NAME.mp4 and NAME.webp in assets/demos and add an entry here.
{
  const GH = 'https://github.com/krishna-theja-nooka/';
  const demos = {
    copilot: ['Fleet Intelligence Copilot', 'fde-enterprise-ai-capstone', 'It explains why V-102 is unavailable, blocks an unapproved action, then creates the case once a second person approves.',
      ['copilot', 'The answer, with the safety policy it is based on.'], ['copilot-2', 'HTTP 409: a different approver must approve before execution.']],
    'fleet-pulse': ['Fleet Pulse Lakehouse', 'vehicle-telemetry-lakehouse', 'The dashboard, the data quality report and the assistant. The assistant uses its keyword fallback in this recording.',
      ['fleet-pulse', 'Fleet overview for seven days of synthetic data.'], ['fleet-pulse-2', 'Pipeline health: 2,889 clean events and 5 quarantined records.'], ['fleet-pulse-3', 'Top vehicles by energy, with the source table and trace ID.'], ['fleet-pulse-4', 'The assistant answering with a local Llama model.']],
    gatehouse: ['Gatehouse · Secure MCP', 'secure-mcp-enterprise-toolkit', 'An operator runs analytics and proposes a ticket. A separate approver reviews it and creates it.',
      ['gatehouse', 'The operations console.'], ['gatehouse-3', 'A proposal waiting for human approval.'], ['gatehouse-2', 'The approved request and the ticket it created.']],
    framelab: ['FrameLab · Video RecSys', 'video-recsys-research-agent', 'The research report from the three-seed benchmark on MovieLens data.',
      ['framelab', 'Recall, entropy and training time for each model.'], ['framelab-2', 'The report header and test results.'], ['framelab-3', 'Recall at 10, and what the experiment shows.']],
    llmops: ['LLMOps Observability', 'LLMOps-Observability-Platform', 'One normal request, one provider failure that switches to the fallback model, then the metrics. Providers are simulated.',
      ['llmops', 'The second request fails over to the fallback model.'], ['llmops-2', 'Latency, error, fallback and cost metrics.']],
    rag: ['Production RAG', 'production-rag', 'It loads documents, answers with a citation, and declines a question the documents cannot answer. This is offline mode, without an LLM.',
      ['rag', 'An answer with its source document and page.'], ['rag-2', 'No evidence, so no answer. Below it, 8 of 8 evaluation cases pass.']],
    sql: ['Enterprise Text-to-SQL', 'enterprise-text-to-sql-agent', 'A question becomes a parameterized query and a result. A request to drop a table is refused.',
      ['sql', 'The query, its parameters and the result.'], ['sql-2', 'Unsafe request refused, and 4 of 4 evaluation cases pass.']],
    evals: ['GenAI Evaluation Platform', 'genai-evaluation-platform', 'It compares a deliberately weak baseline with a new version, then shows the result for each case.',
      ['evals', 'Baseline pass rate 0.0. The new version passes.'], ['evals-2', 'Results for each case, including the prompt injection test.']],
    support: ['Agentic Customer Support', 'agentic-customer-support', 'A refund request is verified and sent for human approval. A prompt injection attempt is rejected.',
      ['support', 'The order is verified and the refund is waiting for approval.'], ['support-2', 'Prompt injection rejected, and 4 of 4 evaluation cases pass.']]
  };
  const keys = Object.keys(demos);
  const $ = id => document.getElementById(id);
  const dialog = $('demo'), stage = $('demo-stage'), strip = $('demo-strip');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current;

  const showItem = i => {
    const [title, , line, ...stills] = demos[current];
    let el;
    if (i === 0) {
      el = document.createElement('video');
      Object.assign(el, { controls: true, muted: true, playsInline: true, autoplay: !calm, poster: `assets/demos/${current}.webp`, src: `assets/demos/${current}.mp4` });
      el.setAttribute('aria-label', title + ' demo recording');
      $('demo-cap').textContent = line;
    } else {
      el = document.createElement('img');
      el.src = `assets/demos/${stills[i - 1][0]}.webp`;
      el.alt = $('demo-cap').textContent = stills[i - 1][1];
    }
    stage.replaceChildren(el);
    [...strip.children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  };
  const show = key => {
    current = key;
    const [title, repo, , ...stills] = demos[key];
    $('demo-title').textContent = title;
    $('demo-link').href = GH + repo;
    strip.replaceChildren(...[[key, 'Play video'], ...stills].map(([file, label], i) => {
      const b = document.createElement('button'), img = document.createElement('img');
      b.type = 'button';
      b.setAttribute('aria-label', label);
      img.src = `assets/demos/${file}.webp`;
      img.alt = '';
      b.append(img);
      b.addEventListener('click', () => showItem(i));
      return b;
    }));
    showItem(0);
  };
  document.querySelectorAll('.shot').forEach(shot => {
    shot.addEventListener('click', () => { show(shot.dataset.demo); dialog.showModal(); });
    // Silent preview on hover, for mouse users.
    if (calm || !matchMedia('(hover: hover) and (pointer: fine)').matches || !shot.closest('.featured')) return;
    shot.addEventListener('mouseenter', () => {
      const v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, playsInline: true, src: `assets/demos/${shot.dataset.demo}.mp4` });
      v.addEventListener('playing', () => shot.querySelector('img').after(v), { once: true });
      shot.preview = v;
      v.play().catch(() => {});
    });
    shot.addEventListener('mouseleave', () => { shot.preview?.pause(); shot.preview?.remove(); shot.preview = null; shot.querySelector('video')?.remove(); });
  });
  const step = n => show(keys[(keys.indexOf(current) + n + keys.length) % keys.length]);
  dialog.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => step(Number(b.dataset.step))));
  $('demo-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => stage.replaceChildren());
}
