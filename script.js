(()=>{const html=document.documentElement;const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};let lang=store.get('yf-lang')==='zh'?'zh':'en';let theme=store.get('yf-theme')==='dark'?'dark':'light';const lb=document.getElementById('language'),tb=document.getElementById('theme'),toast=document.getElementById('toast');function apply(){html.lang=lang==='zh'?'zh-CN':'en';html.dataset.theme=theme;document.querySelectorAll('[data-en][data-zh]').forEach(el=>el.textContent=el.dataset[lang]);lb.textContent=lang==='zh'?'EN':'中文';lb.setAttribute('aria-label',lang==='zh'?'切换英文':'Switch to Chinese');tb.setAttribute('aria-pressed',String(theme==='dark'));tb.textContent=theme==='dark'?'☀':'◐';}lb.addEventListener('click',()=>{lang=lang==='en'?'zh':'en';store.set('yf-lang',lang);apply()});tb.addEventListener('click',()=>{theme=theme==='light'?'dark':'light';store.set('yf-theme',theme);apply()});let timer;function notify(t){toast.textContent=t;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2400)}document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);notify(lang==='zh'?'已复制引用':'Citation copied')}catch{window.prompt(lang==='zh'?'请复制引用':'Copy this citation',b.dataset.copy)}}));apply();
fetch('/footer.html')
  .then(response => {
    if (!response.ok) throw new Error('Footer loading failed');
    return response.text();
  })
  .then(markup => {
    const footer = document.querySelector('footer');
    if (footer) {
      footer.innerHTML = markup;
      apply();
    }
  })
  .catch(error => console.error('Unable to load footer:', error));
})();
