// ---- Terminal typewriter sequence ----
  const termLines = [
    {type:'cmd', prompt:'root@recon', text:'whois --target "Carlos Alfonso Lopez Cordova"'},
    {type:'out', text:'[ok]'},
    {type:'kv', k:'nombre', v:'Carlos Alfonso Lopez Cordova'},
    {type:'kv', k:'rol', v:'Especialista en Ciberseguridad Ofensiva'},
    {type:'kv', k:'enfoque', v:'Pentesting Web · API · Active Directory'},
    {type:'kv', k:'ubicación', v:'Lima, Perú'},
    {type:'cmd', prompt:'root@recon', text:'cat certificaciones.txt | wc -l'},
    {type:'out', text:'4  <span class="highlight">// CEHPC · eJPTv2 · eWPTv2 · eCPPTv3</span>'},
    {type:'cmd', prompt:'root@recon', text:'grep -i "critical" hallazgos.log'},
    {type:'out', text:'<span class="tag-open">[CRITICAL]</span> Business Logic Flaw — pasarela de pago — reportado responsablemente'},
    {type:'blank'},
    {type:'out', text:'scan completo. desplázate para ver el informe →'},
  ];

  const termBody = document.getElementById('termBody');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderLineStatic(l){
    const div = document.createElement('div');
    div.className = 'line';
    if(l.type === 'cmd'){
      div.innerHTML = '<span class="prompt">'+l.prompt+'</span><span class="out-key">:~$ </span><span class="cmd">'+l.text+'</span>';
    } else if(l.type === 'kv'){
      div.innerHTML = '<span class="out-key">'+l.k+':</span> <span class="out-val">'+l.v+'</span>';
    } else if(l.type === 'blank'){
      div.innerHTML = '&nbsp;';
    } else {
      div.innerHTML = '<span class="out-val">'+l.text+'</span>';
    }
    return div;
  }

  async function typeSequence(){
    if(reduceMotion){
      termLines.forEach(l => termBody.appendChild(renderLineStatic(l)));
      return;
    }
    for(const l of termLines){
      const div = document.createElement('div');
      div.className = 'line';
      termBody.appendChild(div);

      if(l.type === 'cmd'){
        div.innerHTML = '<span class="prompt">'+l.prompt+'</span><span class="out-key">:~$ </span><span class="cmd"></span><span class="cursor"></span>';
        const cmdSpan = div.querySelector('.cmd');
        const cursor = div.querySelector('.cursor');
        for(let i=0;i<l.text.length;i++){
          cmdSpan.textContent += l.text[i];
          await sleep(14);
        }
        cursor.remove();
        await sleep(180);
      } else if(l.type === 'kv'){
        div.innerHTML = '<span class="out-key">'+l.k+':</span> <span class="out-val">'+l.v+'</span>';
        await sleep(90);
      } else if(l.type === 'blank'){
        div.innerHTML = '&nbsp;';
        await sleep(60);
      } else {
        div.innerHTML = '<span class="out-val">'+l.text+'</span>';
        await sleep(140);
      }
      window.scrollTo === window.scrollTo; // no-op guard
    }
  }
  function sleep(ms){ return new Promise(r => setTimeout(r, ms)); }
  typeSequence();

  // ---- Scroll reveal ----
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.12, rootMargin:'0px 0px -40px 0px'});
  revealEls.forEach((el,i) => { el.style.transitionDelay = (i % 6) * 40 + 'ms'; io.observe(el); });

  // ---- Scroll progress bar ----
  const scanFill = document.getElementById('scanFill');
  function updateProgress(){
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    scanFill.style.width = Math.min(100, Math.max(0, scrolled)) + '%';
  }
  document.addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();

  // ---- Side nav active section tracking ----
  const navLinks = document.querySelectorAll('#sidenav a');
  const sections = Array.from(navLinks).map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = '#' + entry.target.id;
      const link = document.querySelector('#sidenav a[href="'+id+'"]');
      if(!link) return;
      if(entry.isIntersecting){
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, {threshold:0.4});
  sections.forEach(s => navObserver.observe(s));

  // ---- Skill tabs ----
  const tabs = document.querySelectorAll('.skill-tab');
  const panels = document.querySelectorAll('.skill-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.target).classList.add('active');
    });
  });
