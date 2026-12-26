/* ==========================================================================
   Shared interactive helpers for standalone protocol pages
   - Theme toggle synced with main site localStorage ('cv-theme')
   - Interactive reagent checkboxes
   - Batch volume scalers (buffers & DNA loading buffer)
   - Ethanol precipitation live calculator (phenol-chloroform)
   - Anchor copy & Print / Save PDF
   ========================================================================== */

(function () {
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visible');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove('visible'), 2000);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMsg),
        () => showToast('Copy failed — please copy manually')
      );
    } else {
      showToast('Copy failed — please copy manually');
    }
  }

  function formatAmt(val, unit) {
    let scaled = val;
    let outUnit = unit;
    if (unit === 'g' && scaled < 1 && scaled > 0) {
      scaled = scaled * 1000;
      outUnit = 'mg';
    } else if (unit === 'mL' && scaled < 1 && scaled > 0) {
      scaled = scaled * 1000;
      outUnit = 'µL';
    } else if (unit === 'µL' && scaled >= 1000) {
      scaled = scaled / 1000;
      outUnit = 'mL';
    } else if (unit === 'mg' && scaled >= 1000) {
      scaled = scaled / 1000;
      outUnit = 'g';
    }
    const rounded = scaled >= 100 ? Math.round(scaled * 10) / 10
      : scaled >= 10 ? Math.round(scaled * 10) / 10
      : Math.round(scaled * 100) / 100;
    return `${Number(rounded.toFixed(2))}${outUnit ? ' ' + outUnit : ''}`;
  }

  // Theme toggle
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme');
      const next = curr === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('cv-theme', next); } catch (e) {}
      showToast(next === 'dark' ? 'Switched to dark mode' : 'Switched to light mode');
    });
  }

  // Print / Save PDF
  document.querySelectorAll('[data-print-btn]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  // Reset all checkboxes
  document.querySelectorAll('[data-reset-checks]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.proto-check').forEach((cb) => {
        cb.checked = false;
      });
      document.querySelectorAll('.is-checked').forEach((el) => {
        el.classList.remove('is-checked');
      });
      showToast('Cleared all checkboxes');
    });
  });

  // Checkbox strikethrough toggle
  document.querySelectorAll('.proto-check').forEach((cb) => {
    cb.addEventListener('change', () => {
      const alt = cb.closest('.reagent-alt');
      if (alt) {
        alt.classList.toggle('is-checked', cb.checked);
        return;
      }
      const row = cb.closest('tr, li');
      if (row) row.classList.toggle('is-checked', cb.checked);
    });
  });

  // Copy section anchor link
  document.querySelectorAll('[data-copy-anchor]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = window.location.origin + window.location.pathname + '#' + btn.dataset.copyAnchor;
      copyText(url, 'Copied link to #' + btn.dataset.copyAnchor);
    });
  });

  // Left-side TOC sidebar: collapse on <=1024px, scroll-spy active section
  const tocDetails = document.querySelector('.proto-toc-details');
  const tocLinks = Array.from(document.querySelectorAll('.proto-toc a[href^="#"]'));
  if (tocDetails) {
    const syncTocOpen = () => {
      tocDetails.open = window.innerWidth > 1024;
    };
    syncTocOpen();
    let wasDesktop = window.innerWidth > 1024;
    window.addEventListener('resize', () => {
      const isDesktop = window.innerWidth > 1024;
      if (isDesktop !== wasDesktop) {
        tocDetails.open = isDesktop;
        wasDesktop = isDesktop;
      }
    });
    tocLinks.forEach((a) => {
      a.addEventListener('click', () => {
        if (window.innerWidth <= 1024) tocDetails.open = false;
      });
    });
  }

  if (tocLinks.length && 'IntersectionObserver' in window) {
    const sections = tocLinks
      .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean);
    const linkById = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const setActive = (id) => {
      tocLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    };
    if (sections[0]) setActive(sections[0].id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length && linkById.has(visible[0].target.id)) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-88px 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Recipe batch volume scaler
  document.querySelectorAll('[data-scale-group]').forEach((card) => {
    const baseVol = Number(card.dataset.baseVol);
    const buttons = card.querySelectorAll('[data-target-vol]');

    function applyScale(targetVol) {
      const factor = targetVol / baseVol;
      card.querySelectorAll('[data-amt], [data-kind="to-vol"]').forEach((cell) => {
        const prefix = cell.dataset.prefix || '';
        const base = Number(cell.dataset.amt);
        const unit = cell.dataset.unit || '';
        if (cell.dataset.kind === 'to-vol') {
          cell.textContent = prefix + formatAmt(targetVol, unit);
        } else {
          cell.textContent = prefix + formatAmt(base * factor, unit);
        }
      });
      card.querySelectorAll('[data-vol-label]').forEach((el) => {
        el.textContent = formatAmt(targetVol, el.dataset.volUnit || 'mL');
      });
      buttons.forEach((b) => b.classList.toggle('active', Number(b.dataset.targetVol) === targetVol));
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => applyScale(Number(btn.dataset.targetVol)));
    });
  });

  // Reaction count (n×) master-mix scaler (used on Smart-seq2)
  document.querySelectorAll('[data-rxn-group]').forEach((card) => {
    const buttons = card.querySelectorAll('[data-rxn-n]');
    function applyRxnScale(n) {
      card.querySelectorAll('[data-rxn-amt]').forEach((cell) => {
        const base = Number(cell.dataset.rxnAmt);
        const unit = cell.dataset.rxnUnit || 'µL';
        cell.textContent = formatAmt(base * n, unit);
      });
      card.querySelectorAll('[data-rxn-label]').forEach((el) => {
        el.textContent = n === 1 ? '1 rxn' : `${n} rxns`;
      });
      buttons.forEach((b) => b.classList.toggle('active', Number(b.dataset.rxnN) === n));
    }
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => applyRxnScale(Number(btn.dataset.rxnN)));
    });
  });

  // Phenol-chloroform Ethanol Precipitation calculator
  const ethInput = document.getElementById('eth-sample-vol');
  if (ethInput) {
    const presetBtns = document.querySelectorAll('[data-eth-preset]');
    function updateEthCalc(v) {
      const sample = Math.max(1, Number(v) || 0);
      const nh4 = sample * 0.5;
      const etoh = 2.5 * (sample + nh4);
      const totalWithoutCarrier = sample + nh4 + etoh;
      const totalWithCarrier = totalWithoutCarrier + 1;

      const elSample = document.getElementById('eth-out-sample');
      const elNh4 = document.getElementById('eth-out-nh4');
      const elEtoh = document.getElementById('eth-out-etoh');
      const elTotal = document.getElementById('eth-out-total');

      if (elSample) elSample.textContent = formatAmt(sample, 'µL');
      if (elNh4) elNh4.textContent = formatAmt(nh4, 'µL');
      if (elEtoh) elEtoh.textContent = formatAmt(etoh, 'µL');
      if (elTotal) elTotal.textContent = formatAmt(totalWithCarrier, 'µL');

      presetBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.ethPreset) === sample));
    }

    ethInput.addEventListener('input', () => updateEthCalc(ethInput.value));
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        ethInput.value = btn.dataset.ethPreset;
        updateEthCalc(btn.dataset.ethPreset);
      });
    });
    updateEthCalc(ethInput.value);
  }

  // Enhanced Gibson Assembly Reaction Calculator
  const gibsonVec = document.getElementById('gibson-vec');
  const gibsonIns = document.getElementById('gibson-ins');
  if (gibsonVec && gibsonIns) {
    let totalVol = 10;
    const totalBtns = document.querySelectorAll('[data-gibson-total]');
    function updateGibson() {
      const vec = Math.max(0, Number(gibsonVec.value) || 0);
      const ins = Math.max(0, Number(gibsonIns.value) || 0);
      const mix = totalVol / 2;
      const h2o = mix - vec - ins;

      document.getElementById('gibson-out-vec').textContent = formatAmt(vec, 'µL');
      document.getElementById('gibson-out-ins').textContent = formatAmt(ins, 'µL');
      document.getElementById('gibson-out-mix').textContent = formatAmt(mix, 'µL');
      const h2oEl = document.getElementById('gibson-out-h2o');
      h2oEl.textContent = h2o >= 0 ? formatAmt(h2o, 'µL') : 'Exceeds rxn vol!';
      h2oEl.style.color = h2o >= 0 ? '' : 'var(--accent)';
      document.getElementById('gibson-out-total').textContent = formatAmt(totalVol, 'µL');
      totalBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.gibsonTotal) === totalVol));
    }
    gibsonVec.addEventListener('input', updateGibson);
    gibsonIns.addEventListener('input', updateGibson);
    totalBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        totalVol = Number(btn.dataset.gibsonTotal);
        updateGibson();
      });
    });
    updateGibson();
  }

  // Western Blot SDS-PAGE X% Gel Calculator
  const gelPctBtns = document.querySelectorAll('[data-gel-pct]');
  const gelVolBtns = document.querySelectorAll('[data-gel-vol]');
  if (gelPctBtns.length && gelVolBtns.length) {
    let gelPct = 10;
    let gelVol = 10;
    function updateGel() {
      const factor = gelVol / 10;
      const acry = (gelPct / 3) * factor;
      const tris = 2.5 * factor;
      const sdsUl = 100 * factor;
      const apsUl = 100 * factor;
      const temedUl = 5 * factor;
      const h2o = gelVol - acry - tris - (sdsUl + apsUl + temedUl) / 1000;

      document.getElementById('gel-vol-head').textContent = `for ${gelVol} mL`;
      document.getElementById('gel-out-pct').textContent = `${gelPct}%`;
      document.getElementById('gel-out-acry').textContent = formatAmt(acry, 'mL');
      document.getElementById('gel-out-tris').textContent = formatAmt(tris, 'mL');
      document.getElementById('gel-out-sds').textContent = formatAmt(sdsUl, 'µL');
      document.getElementById('gel-out-aps').textContent = formatAmt(apsUl, 'µL');
      document.getElementById('gel-out-temed').textContent = formatAmt(temedUl, 'µL');
      document.getElementById('gel-out-h2o').textContent = formatAmt(h2o, 'mL');

      gelPctBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.gelPct) === gelPct));
      gelVolBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.gelVol) === gelVol));
    }
    gelPctBtns.forEach((b) => b.addEventListener('click', () => { gelPct = Number(b.dataset.gelPct); updateGel(); }));
    gelVolBtns.forEach((b) => b.addEventListener('click', () => { gelVol = Number(b.dataset.gelVol); updateGel(); }));
    updateGel();
  }
})();
