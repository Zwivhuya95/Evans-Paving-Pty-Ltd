// Evans Paving — small enhancements

(function(){
  const navLinks = document.querySelectorAll('a[data-nav]');
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  navLinks.forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if(!href) return;
    if(href === current || (current === 'index.html' && href === 'index.html')){
      a.classList.add('active-nav');
    }
  });

  // Set active style via inline style injection (keeps CSS simple)
  const styleId = 'active-nav-style';
  if(!document.getElementById(styleId)){
    const st = document.createElement('style');
    st.id = styleId;
    st.textContent = `.active-nav{background: rgba(212,175,55,.12) !important; border:1px solid rgba(212,175,55,.28) !important; color: var(--text) !important;}`;
    document.head.appendChild(st);
  }

  // Masonry image height variety: add CSS height class based on aspect ratio
  const items = document.querySelectorAll('[data-masonry-item] img');
  items.forEach((img) => {
    img.addEventListener('load', () => {
      const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
      // ratio > 1 => landscape
      if(ratio > 1.2) img.style.objectFit = 'cover';
    }, {once:true});
  });
})();

