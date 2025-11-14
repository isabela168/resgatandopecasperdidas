  // estado do inventário
  const state = { placa:false, hd:false, fonte:false };

  // controle de slides
  function showSlide(n){
    document.querySelectorAll('.slide').forEach(s=> {
      s.classList.remove('active');
      s.setAttribute('aria-hidden','true');
    });
    const el = document.getElementById('slide'+n);
    if(el){
      el.classList.add('active');
      el.setAttribute('aria-hidden','false');
    }
    refreshInventories();
    window.scrollTo({top:0,behavior:'smooth'});
  }

  // coletar item
  function collectItem(item){
    if(item === 'mouse'){
      // escolha errada -> slide14
      showSlide(14);
      return;
    }

    if(item === 'placa') state.placa = true;
    if(item === 'hd') state.hd = true;
    if(item === 'fonte') state.fonte = true;

    // navegação específica
    if(item === 'placa') showSlide(8);   // inventário com placa
    if(item === 'hd') showSlide(11);     // inventário placa+hd
    if(item === 'fonte') showSlide(12);  // inventário completo (ou atualizado)
  }

  // atualiza inventários visuais conforme estado
  function refreshInventories(){
    // helper para criar SVG nodes
    function svgPlaca(){ return `<svg width="48" height="48" viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="12" width="48" height="40" rx="3" fill="#16323f"/><rect x="14" y="18" width="12" height="8" rx="1" fill="#00bcd4"/></svg>`; }
    function svgHD(){ return `<svg width="48" height="48" viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="14" width="48" height="36" rx="4" fill="#1b2430"/><circle cx="22" cy="32" r="4" fill="#00bcd4"/></svg>`; }
    function svgFonte(){ return `<svg width="48" height="48" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="16" width="44" height="32" rx="4" fill="#1b2430"/><rect x="20" y="26" width="8" height="12" rx="2" fill="#00bcd4"/></svg>`; }

    // slide8 (placa apenas)
    const s8_1 = document.getElementById('s8-1');
    if(s8_1){
      if(state.placa){ s8_1.classList.remove('empty'); s8_1.innerHTML = svgPlaca(); }
      else { s8_1.classList.add('empty'); s8_1.innerHTML = ''; }
    }

    // slide11 (placa + hd)
    const s11_1 = document.getElementById('s11-1');
    const s11_2 = document.getElementById('s11-2');
    if(s11_1 && s11_2){
      if(state.placa){ s11_1.classList.remove('empty'); s11_1.innerHTML = svgPlaca(); } else { s11_1.classList.add('empty'); s11_1.innerHTML = ''; }
      if(state.hd){ s11_2.classList.remove('empty'); s11_2.innerHTML = svgHD(); } else { s11_2.classList.add('empty'); s11_2.innerHTML = ''; }
    }

    // slide12 (placa + hd + fonte)
    const s12_1 = document.getElementById('s12-1');
    const s12_2 = document.getElementById('s12-2');
    const s12_3 = document.getElementById('s12-3');
    if(s12_1 && s12_2 && s12_3){
      if(state.placa){ s12_1.classList.remove('empty'); s12_1.innerHTML = svgPlaca(); } else { s12_1.classList.add('empty'); s12_1.innerHTML = ''; }
      if(state.hd){ s12_2.classList.remove('empty'); s12_2.innerHTML = svgHD(); } else { s12_2.classList.add('empty'); s12_2.innerHTML = ''; }
      if(state.fonte){ s12_3.classList.remove('empty'); s12_3.innerHTML = svgFonte(); } else { s12_3.classList.add('empty'); s12_3.innerHTML = ''; }
    }

    // slide8/11/12: if all collected and we're on slide12, keep filled (handled above)
  }

  // finalizar -> volta ao slide 1 e reseta jogo
  function finalizar(){
    state.placa = false;
    state.hd = false;
    state.fonte = false;
    refreshInventories();
    showSlide(1);
  }

  // iniciar - garantir inventário correto ao carregar
  refreshInventories();
