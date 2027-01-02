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

  // Left-side TOC sidebar: collapse on <=1024px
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

  /* ========================================================================
     Export to OneNote (Rich HTML / .html) & Notion (Markdown / .md)
     - Works across all standalone protocol pages with live scaled values
     - Resolves relative links against public https://liuhj.org URLs
     - Rasterizes inline SVG diagrams to 2× PNGs for standalone OneNote .html
     ======================================================================== */
  (function initProtocolExport() {
    const actionsEl = document.querySelector('.proto-header-actions');
    const contentEl = document.querySelector('.proto-content');
    if (!actionsEl || !contentEl) return;

    const SKIP_INLINE_SEL = 'svg, button, input, select, textarea, .reagent-visuals, .chem-struct, .ghs-strip, .copy-anchor, .calc-bar, .s2-calc, .cc-calc, .sb-calc, .recipe-controls';
    const SKIP_BLOCK_SEL = SKIP_INLINE_SEL + ', .proto-footer-nav, .proto-toc, script, style, template';
    const HEADING_SEL = 'summary, h2, h3, h4, h5, h6, .proto-section-heading, .s2-opt-label, .s2-mini-head';

    function getPublicPageUrl() {
      const host = window.location.hostname;
      if ((window.location.protocol === 'https:' || window.location.protocol === 'http:') && host && host !== '127.0.0.1' && host !== 'localhost') {
        return window.location.origin + window.location.pathname;
      }
      return 'https://liuhj.org' + window.location.pathname;
    }

    function resolveUrl(href) {
      if (!href) return '';
      if (/^(mailto:|tel:|data:|javascript:)/i.test(href)) return href;
      if (href.startsWith('#')) return getPublicPageUrl() + href;
      try {
        return new URL(href, getPublicPageUrl()).href;
      } catch (e) {
        return href;
      }
    }

    function getBaseFilename() {
      const pdfLink = actionsEl.querySelector('a[href$=".pdf"]');
      if (pdfLink) {
        const raw = (pdfLink.getAttribute('href') || '').split('/').pop().replace(/\.pdf$/i, '');
        if (raw) return raw;
      }
      const title = (document.querySelector('.proto-title')?.textContent || document.title || 'Protocol').trim();
      return title.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '') || 'Protocol';
    }

    function cleanText(str) {
      return (str || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function escHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function escMdTable(str) {
      return String(str || '').replace(/\|/g, '\\|').replace(/\r?\n+/g, ' ').trim();
    }

    function copyFallbackText(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }

    function copyFallbackHtml(html, plain) {
      const onCopy = (e) => {
        e.clipboardData.setData('text/html', html);
        e.clipboardData.setData('text/plain', plain);
        e.preventDefault();
      };
      document.addEventListener('copy', onCopy);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.removeEventListener('copy', onCopy);
      return ok;
    }

    async function copyMarkdown(md, okMsg) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(md);
          showToast(okMsg);
          return;
        }
      } catch (e) {}
      showToast(copyFallbackText(md) ? okMsg : 'Copy failed — try Download .md');
    }

    async function copyRichHtml(html, plain, okMsg) {
      try {
        if (navigator.clipboard && window.ClipboardItem && navigator.clipboard.write) {
          const item = new ClipboardItem({
            'text/html': new Blob([html], { type: 'text/html' }),
            'text/plain': new Blob([plain], { type: 'text/plain' }),
          });
          await navigator.clipboard.write([item]);
          showToast(okMsg);
          return;
        }
      } catch (e) {}
      showToast(copyFallbackHtml(html, plain) ? okMsg : 'Copy failed — try Download .html');
    }

    function downloadFile(filename, content, mime) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function getHeaderMeta() {
      const titleEl = document.querySelector('.proto-title');
      const title = cleanText(titleEl ? titleEl.textContent : document.title);
      const eyebrow = cleanText(document.querySelector('.proto-eyebrow')?.textContent || '');
      let subtitle = '';
      if (titleEl) {
        let sib = titleEl.nextElementSibling;
        while (sib) {
          if (sib.tagName === 'P' && !sib.classList.contains('proto-eyebrow')) {
            subtitle = cleanText(sib.textContent);
            break;
          }
          sib = sib.nextElementSibling;
        }
      }
      const pills = Array.from(document.querySelectorAll('.proto-meta .proto-meta-pill'))
        .filter((el) => !el.classList.contains('pdf-pill'))
        .map((el) => cleanText(el.textContent))
        .filter(Boolean);
      return { title, eyebrow, subtitle, pills, url: getPublicPageUrl() };
    }

    /* ----- Light-mode SVG rasterizer (2× PNG data URL for OneNote .html) ----- */
    function getPrintVarOverrides() {
      const map = new Map();
      try {
        Array.from(document.styleSheets).forEach((sheet) => {
          let rules;
          try { rules = sheet.cssRules; } catch (e) { return; }
          if (!rules) return;
          Array.from(rules).forEach((rule) => {
            if (rule.type !== CSSRule.MEDIA_RULE) return;
            if (!/\bprint\b/i.test(rule.conditionText || rule.media?.mediaText || '')) return;
            Array.from(rule.cssRules || []).forEach((inner) => {
              if (inner.type !== CSSRule.STYLE_RULE || !inner.style) return;
              const vars = {};
              for (let i = 0; i < inner.style.length; i++) {
                const prop = inner.style[i];
                if (prop.startsWith('--')) vars[prop] = inner.style.getPropertyValue(prop).trim();
              }
              if (Object.keys(vars).length) map.set(inner.selectorText, vars);
            });
          });
        });
      } catch (e) {}
      return map;
    }

    function applyLightVarsToClone(origSvg, cloneSvg) {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const printVars = isDark ? getPrintVarOverrides() : null;
      const fig = origSvg.closest('figure, .ss2-mini-wrap, .ni-mini-wrap') || origSvg.parentElement;
      const collected = {};
      if (printVars && fig) {
        printVars.forEach((vars, sel) => {
          try {
            if (fig.matches(sel) || origSvg.matches(sel) || (fig.closest && fig.closest(sel))) {
              Object.assign(collected, vars);
            }
          } catch (e) {}
        });
      }
      // Inject standard CSS font & light palette tokens on root clone SVG
      const stylePairs = Object.entries(collected).map(([k, v]) => `${k}:${v}`).join(';');
      if (stylePairs) cloneSvg.setAttribute('style', (cloneSvg.getAttribute('style') ? cloneSvg.getAttribute('style') + ';' : '') + stylePairs);

      // Copy resolved presentation styles from live DOM (or light-mapped vars when dark)
      const STYLE_PROPS = [
        'fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin',
        'opacity', 'fill-opacity', 'stroke-opacity', 'font-family', 'font-size', 'font-weight',
        'letter-spacing', 'text-anchor', 'dominant-baseline'
      ];
      function resolveVarColor(val) {
        if (!val || !isDark) return val;
        // Replace var(--x) using collected print palette when in dark mode
        return val.replace(/var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\)/g, (_, name, fb) => {
          if (collected[name]) return collected[name];
          return fb ? fb.trim() : '';
        });
      }
      const origNodes = [origSvg, ...origSvg.querySelectorAll('*')];
      const cloneNodes = [cloneSvg, ...cloneSvg.querySelectorAll('*')];
      for (let i = 0; i < origNodes.length && i < cloneNodes.length; i++) {
        const o = origNodes[i];
        const c = cloneNodes[i];
        const cs = window.getComputedStyle(o);
        if (o.tagName.toLowerCase() === 'text' || o.tagName.toLowerCase() === 'tspan') {
          if (o.classList.contains('m')) {
            c.setAttribute('font-family', 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace');
          } else {
            c.setAttribute('font-family', 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif');
          }
        }
        // Preserve explicit var(...) attributes mapped to light print palette in dark mode
        if (isDark) {
          ['fill', 'stroke'].forEach((attr) => {
            const raw = o.getAttribute(attr);
            if (raw && raw.includes('var(')) {
              const mapped = resolveVarColor(raw);
              if (mapped) c.setAttribute(attr, mapped);
            }
          });
        }
        STYLE_PROPS.forEach((p) => {
          if ((p === 'fill' || p === 'stroke') && isDark) {
            const raw = o.getAttribute(p);
            if (raw && raw.includes('var(')) return;
          }
          if (p === 'font-family' && (o.tagName.toLowerCase() === 'text' || o.tagName.toLowerCase() === 'tspan')) return;
          const v = cs.getPropertyValue(p);
          if (!v || v === 'none' && (p === 'stroke-dasharray')) return;
          if (p === 'opacity' && v === '1') return;
          if (p === 'fill-opacity' && v === '1') return;
          if (p === 'stroke-opacity' && v === '1') return;
          if (p === 'letter-spacing' && (v === 'normal' || v === '0px')) return;
          if ((p === 'fill' || p === 'stroke') && o.getAttribute(p) === 'none') { c.setAttribute(p, 'none'); return; }
          if (p === 'fill' || p === 'stroke') {
            if (isDark && o.tagName.toLowerCase() === 'text' && v === 'rgb(229, 231, 235)') return;
            c.style[p] = v;
          } else if (p === 'font-size' || p === 'font-weight' || p === 'letter-spacing' || p === 'stroke-width' || p === 'stroke-dasharray' || p === 'stroke-linecap' || p === 'stroke-linejoin' || p === 'opacity' || p === 'fill-opacity' || p === 'stroke-opacity' || p === 'text-anchor') {
            c.setAttribute(p, v);
          }
        });
      }
      // Clean class-based mono fallback inside SVG when embedded standalone
      cloneSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    }

    function svgToPngDataUrl(svgEl) {
      return new Promise((resolve) => {
        try {
          const vb = svgEl.viewBox && svgEl.viewBox.baseVal;
          let w = (vb && vb.width) ? vb.width : (svgEl.getBoundingClientRect().width || 720);
          let h = (vb && vb.height) ? vb.height : (svgEl.getBoundingClientRect().height || 160);
          if (w <= 0 || h <= 0) { resolve(null); return; }
          const clone = svgEl.cloneNode(true);
          applyLightVarsToClone(svgEl, clone);
          // Add white/warm card background matching print wrap
          clone.setAttribute('width', String(Math.round(w)));
          clone.setAttribute('height', String(Math.round(h)));
          const xml = new XMLSerializer().serializeToString(clone);
          const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const img = new Image();
          img.onload = () => {
            try {
              const scale = Math.min(2, 1600 / w);
              const canvas = document.createElement('canvas');
              canvas.width = Math.max(1, Math.round(w * scale));
              canvas.height = Math.max(1, Math.round(h * scale));
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#FAF8F4';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL('image/png');
              URL.revokeObjectURL(url);
              resolve({ dataUrl, width: Math.round(w), height: Math.round(h) });
            } catch (err) {
              URL.revokeObjectURL(url);
              resolve(null);
            }
          };
          img.onerror = () => {
            URL.revokeObjectURL(url);
            resolve(null);
          };
          img.src = url;
        } catch (e) {
          resolve(null);
        }
      });
    }

    async function buildImageMap() {
      const map = new Map();
      const svgs = Array.from(contentEl.querySelectorAll('svg')).filter((s) => !s.closest('.reagent-visuals, .chem-struct, .ghs-strip, .copy-anchor, .proto-footer-nav'));
      await Promise.all(svgs.map(async (svg) => {
        const res = await svgToPngDataUrl(svg);
        if (res) map.set(svg, res);
      }));
      // Local photos should travel with the downloaded file, just like SVGs.
      const photos = contentEl.querySelectorAll('figure img');
      await Promise.all(Array.from(photos, async (img) => {
        try {
          await img.decode();
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          canvas.getContext('2d').drawImage(img, 0, 0);
          map.set(img, { dataUrl: canvas.toDataURL('image/png') });
        } catch (e) {
          // A failed or cross-origin image retains its online figure link.
        }
      }));
      return map;
    }

    /* ----- Inline serializers ----- */
    function inlineToMd(node) {
      if (node.nodeType === Node.TEXT_NODE) return node.nodeValue.replace(/\s+/g, ' ');
      if (node.nodeType !== Node.ELEMENT_NODE) return '';
      if (node.matches && node.matches(SKIP_INLINE_SEL)) return '';
      const tag = node.tagName.toLowerCase();
      if (tag === 'br') return ' ';
      if (tag === 'div' && (node.classList.contains('ss2-mini-wrap') || node.classList.contains('ni-mini-wrap'))) return '';
      let inner = Array.from(node.childNodes).map(inlineToMd).join('');
      if (tag === 'div' || tag === 'p') return inner.trim() ? ` ${inner.trim()} ` : '';
      if (tag === 'strong' || tag === 'b') {
        const t = inner.trim();
        return t ? `**${t}**` : '';
      }
      if (tag === 'em' || tag === 'i') {
        const t = inner.trim();
        return t ? `*${t}*` : '';
      }
      if (tag === 'code') {
        const t = cleanText(inner);
        return t ? `\`${t}\`` : '';
      }
      if (tag === 'a') {
        const href = resolveUrl(node.getAttribute('href') || '');
        const t = inner.trim() || href;
        return href ? `[${t}](${href})` : t;
      }
      if (tag === 'span' && node.classList.contains('opt-badge')) {
        const t = cleanText(inner);
        return t ? ` \`[${t}]\`` : '';
      }
      if (tag === 'span' && node.classList.contains('step-key')) {
        const t = inner.trim();
        return t ? `**${t}**` : '';
      }
      if (tag === 'span' && node.classList.contains('recipe-sub')) {
        const t = cleanText(inner);
        return t ? ` (${t})` : '';
      }
      if (tag === 'span' && node.classList.contains('oligo-sub')) {
        const t = cleanText(inner);
        return t ? ` (${t})` : '';
      }
      if (tag === 'span' && (node.classList.contains('oligo-note') || node.classList.contains('oligo-name') || node.classList.contains('seq-mono'))) {
        return inner.trim() ? ` ${inner.trim()} ` : '';
      }
      if (tag === 'span' && node.classList.contains('storage-tag')) {
        const t = cleanText(inner);
        return t ? ` \`${t}\`` : '';
      }
      return inner;
    }

    function inlineToHtml(node) {
      if (node.nodeType === Node.TEXT_NODE) return escHtml(node.nodeValue.replace(/\s+/g, ' '));
      if (node.nodeType !== Node.ELEMENT_NODE) return '';
      if (node.matches && node.matches(SKIP_INLINE_SEL)) return '';
      const tag = node.tagName.toLowerCase();
      if (tag === 'br') return '<br/>';
      if (tag === 'div' && (node.classList.contains('ss2-mini-wrap') || node.classList.contains('ni-mini-wrap'))) return '';
      const inner = Array.from(node.childNodes).map(inlineToHtml).join('');
      if (tag === 'div' || tag === 'p') return inner.trim() ? ` ${inner.trim()} ` : '';
      if (tag === 'strong' || tag === 'b') return inner.trim() ? `<strong>${inner}</strong>` : '';
      if (tag === 'em' || tag === 'i') return inner.trim() ? `<em>${inner}</em>` : '';
      if (tag === 'code') {
        const t = inner.trim();
        return t ? `<code style="font-family:Consolas,Menlo,monospace;font-size:0.9em;background:#F2EFE9;padding:1px 4px;border-radius:3px;">${t}</code>` : '';
      }
      if (tag === 'sub') {
        return `<sub style="font-size:0.75em;color:#57534E;">${inner}</sub>`;
      }
      if (tag === 'sup') return `<sup style="font-size:0.75em;">${inner}</sup>`;
      if (tag === 'a') {
        const href = resolveUrl(node.getAttribute('href') || '');
        return href ? `<a href="${escHtml(href)}" style="color:#1D4ED8;text-decoration:underline;">${inner || escHtml(href)}</a>` : inner;
      }
      if (tag === 'span') {
        if (node.classList.contains('storage-tag')) {
          return `<span style="color:#5B3A9E;font-weight:600;">${inner}</span>`;
        }
        if (node.classList.contains('step-key')) {
          return `<strong style="color:#B31B1B;background:#FDF2F2;padding:1px 4px;border-radius:3px;">${inner}</strong>`;
        }
        if (node.classList.contains('opt-badge')) {
          const isWarn = node.classList.contains('warn');
          return ` <span style="font-family:Consolas,Menlo,monospace;font-size:0.78em;padding:1px 5px;border-radius:3px;border:1px solid ${isWarn ? '#E5A6A6' : '#C8C1B6'};color:${isWarn ? '#B31B1B' : '#57534E'};background:${isWarn ? '#FDF2F2' : '#FAF8F4'};">${inner.trim()}</span>`;
        }
        if (node.classList.contains('cat-no')) {
          return ` <span style="font-family:Consolas,Menlo,monospace;font-size:0.86em;color:#57534E;">${inner.trim()}</span>`;
        }
        if (node.classList.contains('recipe-sub') || node.classList.contains('oligo-sub')) {
          return ` <span style="font-weight:400;color:#57534E;font-size:0.88em;">(${inner.trim()})</span>`;
        }
        if (node.classList.contains('oligo-note')) {
          return `<div style="margin-top:2px;font-size:0.88em;color:#57534E;">${inner.trim()}</div>`;
        }
        if (node.classList.contains('seq-mono')) {
          return `<div style="font-family:Consolas,Menlo,monospace;font-size:0.9em;color:#1F1D1A;">${inner.trim()}</div>`;
        }
      }
      return inner;
    }

    function normalizeInlineMd(str) {
      return (str || '').replace(/[ \t]+/g, ' ').replace(/ \./g, '.').replace(/ ,/g, ',').trim();
    }

    /* ----- Table serializers ----- */
    function tableToMd(table) {
      const rows = Array.from(table.querySelectorAll('tr'));
      if (!rows.length) return '';
      const hasCheckCol = !!table.querySelector('th.col-check, td.col-check');
      const grid = [];
      const activeSpans = []; // activeSpans[col] = { rem, text }
      let maxCols = 0;

      rows.forEach((tr) => {
        const isGroup = tr.classList.contains('premix-group');
        const cells = Array.from(tr.children).filter((c) => c.tagName === 'TH' || c.tagName === 'TD');
        let checkedPrefix = '';
        const out = [];
        let col = 0;

        function flushActive() {
          while (activeSpans[col] && activeSpans[col].rem > 0) {
            out.push(activeSpans[col].text);
            activeSpans[col].rem -= 1;
            if (activeSpans[col].rem <= 0) activeSpans[col] = null;
            col += 1;
          }
        }

        cells.forEach((cell, idx) => {
          if (hasCheckCol && idx === 0 && cell.classList.contains('col-check')) {
            const cb = cell.querySelector('input[type="checkbox"]');
            if (cb) checkedPrefix = cb.checked ? '☑ ' : '☐ ';
            return;
          }
          flushActive();
          let txt = escMdTable(normalizeInlineMd(inlineToMd(cell)));
          if (checkedPrefix && out.length === 0) {
            txt = checkedPrefix + txt;
            checkedPrefix = '';
          }
          if (isGroup && txt) txt = `**${txt.replace(/^\*\*|\*\*$/g, '')}**`;
          const cspan = Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10));
          const rspan = Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10));
          for (let k = 0; k < cspan; k++) {
            const val = k === 0 ? txt : '';
            out.push(val);
            if (rspan > 1) activeSpans[col] = { rem: rspan - 1, text: val };
            col += 1;
          }
        });
        flushActive();
        if (out.length) {
          maxCols = Math.max(maxCols, out.length);
          grid.push({ out, isHeader: tr.parentElement && tr.parentElement.tagName === 'THEAD' });
        }
      });

      if (!grid.length || !maxCols) return '';
      grid.forEach((r) => { while (r.out.length < maxCols) r.out.push(''); });
      const lines = [];
      lines.push('| ' + grid[0].out.join(' | ') + ' |');
      lines.push('| ' + grid[0].out.map(() => '---').join(' | ') + ' |');
      for (let i = 1; i < grid.length; i++) {
        lines.push('| ' + grid[i].out.join(' | ') + ' |');
      }
      return lines.join('\n');
    }

    function tableToHtml(table) {
      const hasCheckCol = !!table.querySelector('th.col-check, td.col-check');
      const rows = Array.from(table.querySelectorAll('tr'));
      if (!rows.length) return '';
      const out = ['<table style="width:100%;border-collapse:collapse;margin:8px 0 10px;border:1px solid #9E968B;font-size:13px;">'];
      const theadRows = Array.from(table.querySelectorAll('thead tr'));
      const tbodyRows = Array.from(table.querySelectorAll('tbody tr'));
      const renderRow = (tr, isHead) => {
        const isGroup = tr.classList.contains('premix-group');
        const cells = Array.from(tr.children).filter((c) => c.tagName === 'TH' || c.tagName === 'TD');
        let checkedPrefix = '';
        let rowHtml = '<tr>';
        cells.forEach((cell, idx) => {
          if (hasCheckCol && idx === 0 && cell.classList.contains('col-check')) {
            const cb = cell.querySelector('input[type="checkbox"]');
            if (cb) checkedPrefix = cb.checked ? '☑ ' : '☐ ';
            return;
          }
          const tag = isHead ? 'th' : 'td';
          let colspan = Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10));
          if (hasCheckCol && colspan > 1 && idx === 0) colspan -= 1;
          const rowspan = Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10));
          const align = cell.classList.contains('col-num') ? 'right' : 'left';
          const bg = isGroup ? '#E7EFF7' : isHead ? '#F2EFE9' : '#FFFFFF';
          const color = isGroup ? '#255A8C' : '#1F1D1A';
          const fw = (isHead || isGroup) ? '600' : '400';
          const ff = cell.classList.contains('mono') || cell.classList.contains('col-num')
            ? 'font-family:Consolas,Menlo,monospace;'
            : '';
          let inner = inlineToHtml(cell).trim();
          if (checkedPrefix && (idx === 1 || (!cell.classList.contains('col-check') && idx === 0))) {
            inner = checkedPrefix + inner;
            checkedPrefix = '';
          }
          const attrs = [
            colspan > 1 ? `colspan="${colspan}"` : '',
            rowspan > 1 ? `rowspan="${rowspan}"` : '',
            `style="border:1px solid #C8C1B6;padding:5px 8px;text-align:${align};vertical-align:top;background:${bg};color:${color};font-weight:${fw};${ff}"`
          ].filter(Boolean).join(' ');
          rowHtml += `<${tag} ${attrs}>${inner}</${tag}>`;
        });
        return rowHtml + '</tr>';
      };
      if (theadRows.length) out.push('<thead>' + theadRows.map((r) => renderRow(r, true)).join('') + '</thead>');
      if (tbodyRows.length) out.push('<tbody>' + tbodyRows.map((r) => renderRow(r, false)).join('') + '</tbody>');
      if (!theadRows.length && !tbodyRows.length) out.push('<tbody>' + rows.map((r, i) => renderRow(r, i === 0)).join('') + '</tbody>');
      out.push('</table>');
      return out.join('');
    }

    /* ----- Callout styles ----- */
    function getCalloutMeta(el) {
      if (el.classList.contains('critical-box')) return { symbol: '▲', color: '#B31B1B', bg: '#FDF2F2', bd: '#E5B4B4' };
      if (el.classList.contains('qc-box')) return { symbol: '●', color: '#0F766E', bg: '#F0FAF8', bd: '#9FD4CC' };
      return { symbol: '■', color: '#5B3A9E', bg: '#F6F3FC', bd: '#C9B9EA' };
    }

    /* ----- Block serializers ----- */
    function reagentListToMd(ul) {
      const lines = [];
      Array.from(ul.children).forEach((li) => {
        if (li.tagName !== 'LI') return;
        const cb = li.querySelector('input[type="checkbox"]');
        const mark = cb && cb.checked ? '[x]' : '[ ]';
        const main = li.querySelector('.reagent-main') || li.querySelector('.reagent-info') || li.querySelector('.reagent-text');
        const mainTxt = main
          ? Array.from(main.childNodes)
              .filter((n) => !(n.nodeType === 1 && (n.classList.contains('reagent-note') || n.classList.contains('reagent-alt'))))
              .map(inlineToMd).join('')
          : inlineToMd(li);
        lines.push(`- ${mark} ${normalizeInlineMd(mainTxt)}`);
        const alt = li.querySelector('.reagent-alt');
        if (alt) {
          const altCb = alt.querySelector('input[type="checkbox"]');
          const altMark = altCb && altCb.checked ? '[x]' : '[ ]';
          const altBody = alt.querySelector('.reagent-alt-body');
          if (altBody) lines.push(`  - *or* ${altMark} ${normalizeInlineMd(inlineToMd(altBody))}`);
        }
        const note = li.querySelector('.reagent-note');
        if (note) lines.push(`  - ${normalizeInlineMd(inlineToMd(note))}`);
      });
      return lines.join('\n');
    }

    function reagentListToHtml(ul) {
      const items = Array.from(ul.children).filter((li) => li.tagName === 'LI').map((li) => {
        const cb = li.querySelector('input[type="checkbox"]');
        const mark = cb && cb.checked ? '☑ ' : '☐ ';
        const main = li.querySelector('.reagent-main') || li.querySelector('.reagent-info') || li.querySelector('.reagent-text');
        const mainHtml = main
          ? Array.from(main.childNodes)
              .filter((n) => !(n.nodeType === 1 && (n.classList.contains('reagent-note') || n.classList.contains('reagent-alt'))))
              .map(inlineToHtml).join('').trim()
          : inlineToHtml(li).trim();
        let html = `<li style="margin:0 0 6px;line-height:1.45;">${mark}${mainHtml}`;
        const alt = li.querySelector('.reagent-alt');
        if (alt) {
          const altCb = alt.querySelector('input[type="checkbox"]');
          const altMark = altCb && altCb.checked ? '☑ ' : '☐ ';
          const altBody = alt.querySelector('.reagent-alt-body');
          if (altBody) {
            html += `<div style="margin:2px 0 0 18px;font-size:0.95em;"><em>or</em> ${altMark}${inlineToHtml(altBody).trim()}</div>`;
          }
        }
        const note = li.querySelector('.reagent-note');
        if (note) {
          html += `<div style="margin:2px 0 0 18px;font-size:0.88em;color:#57534E;">${inlineToHtml(note).trim()}</div>`;
        }
        return html + '</li>';
      });
      return `<ul style="list-style:none;padding-left:4px;margin:6px 0 10px;">${items.join('')}</ul>`;
    }

    function figureToMd(fig) {
      const cap = fig.querySelector('figcaption');
      const capTxt = cap ? normalizeInlineMd(inlineToMd(cap)) : 'Schematic diagram';
      const anchorId = fig.id || fig.closest('section[id]')?.id || '';
      const anchor = anchorId ? resolveUrl('#' + anchorId) : getPublicPageUrl();
      return `> ${capTxt}\n> [View diagram online](${anchor})`;
    }

    function figureToHtml(fig, imageMap) {
      const images = Array.from(fig.querySelectorAll('svg, img'));
      const cap = fig.querySelector('figcaption');
      const anchorId = fig.id || fig.closest('section[id]')?.id || '';
      const anchor = anchorId ? resolveUrl('#' + anchorId) : getPublicPageUrl();
      const capHtml = cap ? `<p style="margin:4px 0 0;font-size:12px;color:#57534E;line-height:1.4;">${inlineToHtml(cap).trim()}</p>` : '';
      if (images.length && images.every(image => imageMap?.has(image))) {
        const embedded = images.map((image, i) => {
          const alt = cleanText(image.getAttribute('alt') || image.getAttribute('aria-label') ||
            image.querySelector('title')?.textContent || 'Protocol diagram');
          const style = i && image.tagName === 'IMG' && images[0].tagName === 'svg'
            ? 'max-height:80px;max-width:20%;vertical-align:middle;'
            : 'max-width:100%;height:auto;display:block;margin:0 auto;';
          return `<img src="${imageMap.get(image).dataUrl}" alt="${escHtml(alt)}" style="${style}"/>`;
        }).join('');
        return `<div style="margin:8px 0 10px;padding:8px;border:1px solid #D9D4CB;background:#FAF8F4;">${embedded}${capHtml}</div>`;
      }
      return `<p style="margin:6px 0;font-size:12.5px;color:#57534E;background:#FAF8F4;border:1px solid #D9D4CB;padding:6px 10px;">${cap ? inlineToHtml(cap).trim() + ' — ' : ''}<a href="${escHtml(anchor)}" style="color:#1D4ED8;text-decoration:underline;">View diagram online</a></p>`;
    }

    function isNestedLiBlock(node) {
      if (!node || node.nodeType !== Node.ELEMENT_NODE) return false;
      const tag = node.tagName;
      if (node.matches('table, figure, ul, ol, details, ' + HEADING_SEL)) return true;
      if (tag === 'P' && node.classList.contains('step-note')) return true;
      if (tag === 'DIV' && (
        node.classList.contains('table-wrap') ||
        node.classList.contains('premix-wrap') ||
        node.classList.contains('cycler-wrap') ||
        node.classList.contains('mini-table-wrap') ||
        node.classList.contains('critical-box') ||
        node.classList.contains('qc-box') ||
        node.classList.contains('pause-box') ||
        node.classList.contains('sub-mode-block') ||
        node.classList.contains('ss2-mini-wrap') ||
        node.classList.contains('ni-mini-wrap') ||
        node.classList.contains('s2-two-col') ||
        node.classList.contains('two-col-mini')
      )) return true;
      return false;
    }

    function listItemPartsToMd(li) {
      const inlineNodes = [];
      const blockNodes = [];
      Array.from(li.childNodes).forEach((n) => {
        if (isNestedLiBlock(n)) blockNodes.push(n);
        else inlineNodes.push(n);
      });
      const lead = normalizeInlineMd(inlineNodes.map(inlineToMd).join(''));
      const extras = blockNodes.map((b) => {
        if (b.tagName === 'P') return `*${normalizeInlineMd(inlineToMd(b))}*`;
        return nodeToMd(b);
      }).filter(Boolean);
      return { lead, extras };
    }

    function listItemPartsToHtml(li, imageMap) {
      const inlineNodes = [];
      const blockNodes = [];
      Array.from(li.childNodes).forEach((n) => {
        if (isNestedLiBlock(n)) blockNodes.push(n);
        else inlineNodes.push(n);
      });
      const lead = inlineNodes.map(inlineToHtml).join('').trim();
      const extras = blockNodes.map((b) => nodeToHtml(b, imageMap)).filter(Boolean).join('');
      return { lead, extras };
    }

    // Walk both open and collapsed disclosures. Keep direct text interleaved
    // with nested blocks, including headings that have page-specific classes.
    function containerParts(el, block, inline) {
      const parts = [];
      let text = '';
      function flush() {
        if (text.trim()) parts.push(text.trim());
        text = '';
      }
      for (const child of el.childNodes) {
        if (child.nodeType === Node.ELEMENT_NODE &&
            child.matches('div, section, details, p, ul, ol, table, figure, ' + HEADING_SEL)) {
          flush();
          parts.push(block(child));
        } else if (!child.matches?.(SKIP_BLOCK_SEL)) {
          text += inline(child);
        }
      }
      flush();
      return parts.filter(Boolean);
    }

    function nodeToMd(el) {
      if (!el || el.nodeType !== Node.ELEMENT_NODE) return '';
      if (el.matches(SKIP_BLOCK_SEL)) return '';
      if (el.classList.contains('proto-part-divider')) return `\n---\n\n## ${cleanText(el.textContent)}\n`;
      if (el.tagName === 'SECTION') return sectionToMd(el);
      if (el.tagName === 'DIV' && el.classList.contains('table-wrap')) {
        const t = el.querySelector('table');
        return t ? tableToMd(t) : '';
      }
      if (el.tagName === 'TABLE') return tableToMd(el);
      if (el.tagName === 'FIGURE') return figureToMd(el);
      if (el.classList.contains('critical-box') || el.classList.contains('qc-box') || el.classList.contains('pause-box')) {
        const m = getCalloutMeta(el);
        const titleEl = el.querySelector(':scope > strong');
        const label = titleEl ? cleanText(titleEl.textContent) : '';
        const body = Array.from(el.childNodes).filter((n) => n !== titleEl).map(inlineToMd).join('');
        return `> **${m.symbol} ${label}** ${normalizeInlineMd(body)}`.trim();
      }
      if (el.tagName === 'UL' && el.classList.contains('reagent-list')) return reagentListToMd(el);
      if (el.tagName === 'UL') {
        const out = [];
        Array.from(el.children).filter((li) => li.tagName === 'LI').forEach((li) => {
          const { lead, extras } = listItemPartsToMd(li);
          if (lead) out.push(`- ${lead}`);
          extras.forEach((ex) => out.push('\n' + ex + '\n'));
        });
        return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      }
      if (el.tagName === 'OL') {
        const isAlpha = el.classList.contains('s2-substeps');
        const start = parseInt(el.getAttribute('start') || '1', 10);
        const chunks = [];
        Array.from(el.children).filter((li) => li.tagName === 'LI').forEach((li, i) => {
          const { lead, extras } = listItemPartsToMd(li);
          const prefix = isAlpha ? `- **${String.fromCharCode(97 + i)}.**` : `${start + i}.`;
          if (extras.length) {
            chunks.push(`${prefix} ${lead}\n\n${extras.join('\n\n')}`);
          } else {
            chunks.push(`${prefix} ${lead}`);
          }
        });
        return chunks.join('\n\n');
      }
      if (el.matches(HEADING_SEL)) {
        return `#### ${normalizeInlineMd(inlineToMd(el))}`;
      }
      if (el.tagName === 'P') {
        const t = normalizeInlineMd(inlineToMd(el));
        return t || '';
      }
      if (el.matches('.ss2-mini-wrap, .ni-mini-wrap')) return '';
      return containerParts(el, nodeToMd, inlineToMd).join('\n\n');
    }

    function sectionToMd(sec) {
      const blocks = [];
      const h = sec.querySelector(':scope > .recipe-head .recipe-title, :scope > .proto-section-heading h2');
      const timing = sec.querySelector(':scope > .proto-section-heading .timing-label');
      if (h) {
        const title = normalizeInlineMd(inlineToMd(h));
        const tTxt = timing ? ` *(${cleanText(timing.textContent)})*` : '';
        blocks.push(`### ${title}${tTxt}`);
      }
      const tags = sec.querySelector(':scope > .recipe-head .recipe-tags');
      if (tags) {
        const tagSpans = Array.from(tags.children).map((s) => cleanText(s.textContent)).filter(Boolean);
        const tTxt = tagSpans.length ? tagSpans.join(' ') : cleanText(tags.textContent);
        if (tTxt) blocks.push(`*${tTxt}*`);
      }
      Array.from(sec.children).forEach((child) => {
        if (child.classList.contains('recipe-head') || child.classList.contains('proto-section-heading')) return;
        const b = nodeToMd(child);
        if (b) blocks.push(b);
      });
      return blocks.join('\n\n');
    }

    function nodeToHtml(el, imageMap) {
      if (!el || el.nodeType !== Node.ELEMENT_NODE) return '';
      if (el.matches(SKIP_BLOCK_SEL)) return '';
      if (el.classList.contains('proto-part-divider')) {
        return `<h2 style="margin:20px 0 8px;padding-bottom:4px;border-bottom:1.5px solid #B31B1B;color:#B31B1B;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;">${escHtml(cleanText(el.textContent))}</h2>`;
      }
      if (el.tagName === 'SECTION') return sectionToHtml(el, imageMap);
      if (el.tagName === 'DIV' && el.classList.contains('table-wrap')) {
        const t = el.querySelector('table');
        return t ? tableToHtml(t) : '';
      }
      if (el.tagName === 'TABLE') return tableToHtml(el);
      if (el.tagName === 'FIGURE') return figureToHtml(el, imageMap);
      if (el.classList.contains('critical-box') || el.classList.contains('qc-box') || el.classList.contains('pause-box')) {
        const m = getCalloutMeta(el);
        const titleEl = el.querySelector(':scope > strong');
        const label = titleEl ? cleanText(titleEl.textContent) : '';
        const body = Array.from(el.childNodes).filter((n) => n !== titleEl).map(inlineToHtml).join('').trim();
        return `<table style="width:100%;border-collapse:collapse;margin:8px 0;border:1px solid ${m.bd};"><tr><td style="padding:7px 11px;background:${m.bg};color:#1F1D1A;font-size:13px;line-height:1.45;"><strong style="color:${m.color};">${m.symbol} ${escHtml(label)}</strong> ${body}</td></tr></table>`;
      }
      if (el.tagName === 'UL' && el.classList.contains('reagent-list')) return reagentListToHtml(el);
      if (el.tagName === 'UL') {
        const items = Array.from(el.children).filter((li) => li.tagName === 'LI').map((li) => {
          const { lead, extras } = listItemPartsToHtml(li, imageMap);
          return `<li style="margin:0 0 4px;line-height:1.48;">${lead}${extras}</li>`;
        }).join('');
        return `<ul style="margin:6px 0 8px;padding-left:20px;font-size:13.5px;">${items}</ul>`;
      }
      if (el.tagName === 'OL') {
        const isAlpha = el.classList.contains('s2-substeps');
        const start = el.getAttribute('start');
        const attrs = [isAlpha ? 'type="a"' : '', start ? `start="${escHtml(start)}"` : ''].filter(Boolean).join(' ');
        const items = Array.from(el.children).filter((li) => li.tagName === 'LI').map((li) => {
          const { lead, extras } = listItemPartsToHtml(li, imageMap);
          return `<li style="margin:0 0 7px;line-height:1.5;">${lead}${extras}</li>`;
        }).join('');
        return `<ol ${attrs} style="margin:6px 0 10px;padding-left:22px;font-size:13.5px;">${items}</ol>`;
      }
      if (el.matches(HEADING_SEL)) {
        return `<h4 style="margin:11px 0 4px;font-size:13.5px;font-weight:700;color:#1F1D1A;">${inlineToHtml(el).trim()}</h4>`;
      }
      if (el.tagName === 'P') {
        const h = inlineToHtml(el).trim();
        return h ? `<p style="margin:5px 0 8px;font-size:13.5px;line-height:1.5;color:#2E2A26;">${h}</p>` : '';
      }
      if (el.tagName === 'DIV') {
        if (el.classList.contains('ss2-mini-wrap') || el.classList.contains('ni-mini-wrap')) {
          const svg = el.querySelector('svg');
          if (svg && imageMap && imageMap.get(svg)) {
            const info = imageMap.get(svg);
            return `<div style="margin:6px 0;padding:6px;border:1px solid #D9D4CB;background:#FAF8F4;"><img src="${info.dataUrl}" alt="Diagram" style="max-width:100%;height:auto;display:block;"/></div>`;
          }
          return '';
        }
      }
      return containerParts(el, (c) => nodeToHtml(c, imageMap), inlineToHtml).join('\n');
    }

    function sectionToHtml(sec, imageMap) {
      const parts = [];
      const h = sec.querySelector(':scope > .recipe-head .recipe-title, :scope > .proto-section-heading h2');
      const timing = sec.querySelector(':scope > .proto-section-heading .timing-label');
      if (h) {
        const tHtml = timing ? ` <span style="font-family:Consolas,Menlo,monospace;font-size:11.5px;font-weight:400;color:#B31B1B;">${escHtml(cleanText(timing.textContent))}</span>` : '';
        parts.push(`<h3 style="margin:16px 0 4px;padding-bottom:3px;border-bottom:1px solid #D9D4CB;font-size:15.5px;color:#1F1D1A;">${inlineToHtml(h).trim()}${tHtml}</h3>`);
      }
      const tags = sec.querySelector(':scope > .recipe-head .recipe-tags');
      if (tags) {
        const tagHtml = Array.from(tags.children).map((s) => inlineToHtml(s).trim()).filter(Boolean).join(' ');
        parts.push(`<p style="margin:2px 0 6px;font-family:Consolas,Menlo,monospace;font-size:11.5px;color:#57534E;">${tagHtml || inlineToHtml(tags).trim()}</p>`);
      }
      Array.from(sec.children).forEach((child) => {
        if (child.classList.contains('recipe-head') || child.classList.contains('proto-section-heading')) return;
        const b = nodeToHtml(child, imageMap);
        if (b) parts.push(b);
      });
      return parts.join('\n');
    }

    function buildMarkdown() {
      const meta = getHeaderMeta();
      const out = [`# ${meta.title}`];
      if (meta.eyebrow) out.push(`*${meta.eyebrow}*`);
      if (meta.subtitle) out.push(meta.subtitle);
      if (meta.pills.length) out.push(meta.pills.map((p) => `\`${p}\``).join(' · '));
      out.push(`> Source: [${meta.url}](${meta.url})`);
      Array.from(contentEl.children).forEach((child) => {
        const md = nodeToMd(child);
        if (md) out.push(md);
      });
      return out.join('\n\n') + '\n';
    }

    function buildBodyHtml(imageMap) {
      const meta = getHeaderMeta();
      const out = [
        '<div style="font-family:Inter,-apple-system,BlinkMacSystemFont,\'Segoe UI\',Arial,sans-serif;color:#1F1D1A;background:#FFFFFF;max-width:860px;line-height:1.5;">',
      ];
      if (meta.eyebrow) {
        out.push(`<p style="margin:0 0 2px;font-family:Consolas,Menlo,monospace;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:#B31B1B;">${escHtml(meta.eyebrow)}</p>`);
      }
      out.push(`<h1 style="margin:0 0 6px;font-size:24px;color:#1F1D1A;">${escHtml(meta.title)}</h1>`);
      if (meta.subtitle) out.push(`<p style="margin:0 0 6px;font-size:14px;color:#57534E;">${escHtml(meta.subtitle)}</p>`);
      if (meta.pills.length) {
        out.push(`<p style="margin:0 0 8px;font-family:Consolas,Menlo,monospace;font-size:11.5px;color:#57534E;">${meta.pills.map((p) => escHtml(p)).join(' · ')}</p>`);
      }
      out.push(`<p style="margin:0 0 14px;font-size:12px;color:#57534E;">Source: <a href="${escHtml(meta.url)}" style="color:#1D4ED8;text-decoration:underline;">${escHtml(meta.url)}</a></p>`);
      Array.from(contentEl.children).forEach((child) => {
        const h = nodeToHtml(child, imageMap);
        if (h) out.push(h);
      });
      out.push(`<hr style="border:none;border-top:1px solid #D9D4CB;margin:20px 0 8px;"/><p style="font-size:11.5px;color:#57534E;">Exported from <a href="${escHtml(meta.url)}" style="color:#1D4ED8;">${escHtml(meta.url)}</a></p>`);
      out.push('</div>');
      return out.join('\n');
    }

    function wrapStandaloneHtml(title, bodyHtml) {
      return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(title)} — OneNote Export</title>
  <style>
    body { margin: 24px auto; padding: 0 20px; max-width: 900px; background: #FFFFFF; color: #1F1D1A; }
    @media print { body { margin: 0; max-width: none; } }
  </style>
</head>
<body>
${bodyHtml}
</body>
</html>
`;
    }

    /* ----- Inject Export Dropdown into .proto-header-actions ----- */
    const wrap = document.createElement('div');
    wrap.className = 'proto-export';
    wrap.setAttribute('data-export-wrap', '');

    const htmlIcon = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5.5 4.8 2.3 8 5.5 11.2"/><polyline points="10.5 4.8 13.7 8 10.5 11.2"/><line x1="8.9" y1="3.6" x2="7.1" y2="12.4"/></svg>';
    const mdIcon = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true"><rect x="1.2" y="2.8" width="13.6" height="10.4" rx="2" stroke="currentColor" stroke-width="1.25"/><path d="M3.6 10.4V5.6h1.3l1.3 2.1 1.3-2.1h1.3v4.8H7.5V7.7l-1.3 2-1.3-2v2.7H3.6z" fill="currentColor"/><path d="M11.6 5.6v3.1h1.2l-1.8 1.9-1.8-1.9h1.2V5.6h1.2z" fill="currentColor"/></svg>';

    const onenoteIcon = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="2.8" fill="#7719AA"/><path d="M4.8 11.6V4.4h1.6l3.2 4.8V4.4H11.2v7.2H9.6L6.4 6.8v4.8H4.8z" fill="#fff"/></svg>';
    const wordIcon = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="2.8" fill="#185ABD"/><path d="M3.5 4.6h1.4l1.1 4.8 1.2-4.8h1.5l1.2 4.8 1.1-4.8h1.4l-1.7 6.8H9.2L8 6.9l-1.2 4.5H5.2L3.5 4.6z" fill="#fff"/></svg>';
    const appleNotesIcon = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="2.8" fill="#FFFFFF" stroke="#CFC7BA" stroke-width="0.9"/><path d="M1 3.8A2.8 2.8 0 0 1 3.8 1h8.4A2.8 2.8 0 0 1 15 3.8V5H1V3.8z" fill="#F5C518"/><line x1="3.4" y1="8.1" x2="12.6" y2="8.1" stroke="#CFC7BA" stroke-width="0.9"/><line x1="3.4" y1="10.6" x2="12.6" y2="10.6" stroke="#CFC7BA" stroke-width="0.9"/><line x1="3.4" y1="13" x2="9.4" y2="13" stroke="#CFC7BA" stroke-width="0.9"/></svg>';

    const notionIcon = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="2.8" fill="#FFFFFF" stroke="#1F1D1A" stroke-width="1.15"/><path d="M4.8 11.5V4.5h1.6l3.2 4.7V4.5H11.1v7H9.6L6.3 6.8v4.7H4.8z" fill="#1F1D1A"/></svg>';
    const obsidianIcon = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="2.8" fill="#6D28D9"/><path d="M8.8 3.2 5.4 6.2l-.7 3.9 2.6 2.8 3.5-1.4.6-4.1-2.6-4.2z" fill="#DDD6FE"/><path d="M8.8 3.2 7.3 12.9l3.5-1.4.6-4.1-2.6-4.2z" fill="#A78BFA"/><path d="M5.4 6.2l2.7 1.3-.8 5.4-2.6-2.8.7-3.9z" fill="#8B5CF6"/></svg>';
    const feishuIcon = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="2.8" fill="#EBF3FF"/><path d="M3.4 4.1c2.1.7 4.4 2.1 5.9 3.7L5.6 10.6C4.4 8.6 3.5 6.4 3.4 4.1z" fill="#00D6B9"/><path d="M12.6 5.2c-1.8.8-3.8 2.2-5.4 3.9L5.6 10.6l2.9 1.6c1.9-1.9 3.4-4.2 4.1-7z" fill="#3370FF"/></svg>';

    wrap.innerHTML = `
      <button type="button" class="btn-secondary proto-export-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="proto-export-menu">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>Export</span>
        <svg class="proto-export-chev" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div id="proto-export-menu" class="proto-export-menu" role="menu" aria-label="Export" hidden>
        <div class="proto-export-group">
          <span>Rich HTML <span class="proto-export-ext">(.html)</span></span>
          <span class="proto-export-apps">
            <span class="proto-export-app">${onenoteIcon}OneNote</span>
            <span class="proto-export-app-sep" aria-hidden="true">·</span>
            <span class="proto-export-app">${wordIcon}Word</span>
            <span class="proto-export-app-sep" aria-hidden="true">·</span>
            <span class="proto-export-app">${appleNotesIcon}Apple Notes</span>
          </span>
        </div>
        <button type="button" class="proto-export-item" role="menuitem" data-export="html-copy">
          <span class="proto-export-item-lead"><span class="proto-export-icon">${htmlIcon}</span>Copy Rich HTML</span>
          <span class="proto-export-hint">Paste</span>
        </button>
        <button type="button" class="proto-export-item" role="menuitem" data-export="html-download">
          <span class="proto-export-item-lead"><span class="proto-export-icon">${htmlIcon}</span>Download .html</span>
          <span class="proto-export-hint">+ PNG figs</span>
        </button>
        <div class="proto-export-sep" role="separator"></div>
        <div class="proto-export-group">
          <span>Markdown <span class="proto-export-ext">(.md)</span></span>
          <span class="proto-export-apps">
            <span class="proto-export-app">${notionIcon}Notion</span>
            <span class="proto-export-app-sep" aria-hidden="true">·</span>
            <span class="proto-export-app">${obsidianIcon}Obsidian</span>
            <span class="proto-export-app-sep" aria-hidden="true">·</span>
            <span class="proto-export-app">${feishuIcon}Feishu</span>
          </span>
        </div>
        <button type="button" class="proto-export-item" role="menuitem" data-export="md-copy">
          <span class="proto-export-item-lead"><span class="proto-export-icon">${mdIcon}</span>Copy Markdown</span>
          <span class="proto-export-hint">Paste</span>
        </button>
        <button type="button" class="proto-export-item" role="menuitem" data-export="md-download">
          <span class="proto-export-item-lead"><span class="proto-export-icon">${mdIcon}</span>Download .md</span>
          <span class="proto-export-hint">Import</span>
        </button>
      </div>
    `;

    const pdfBtn = actionsEl.querySelector('.btn-primary');
    if (pdfBtn) {
      actionsEl.insertBefore(wrap, pdfBtn);
    } else {
      actionsEl.appendChild(wrap);
    }

    const toggle = wrap.querySelector('.proto-export-btn');
    const menu = wrap.querySelector('.proto-export-menu');

    function closeMenu(focusToggle) {
      if (menu.hidden) return;
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (focusToggle) toggle.focus();
    }

    const items = Array.from(menu.querySelectorAll('[data-export]'));
    function openMenu() {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
    }

    toggle.addEventListener('click', (e) => {
      if (!menu.hidden) return closeMenu(false);
      openMenu();
      if (e.detail === 0) items[0].focus();
    });

    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
      if (menu.hidden && (e.key === 'Home' || e.key === 'End')) return;
      e.preventDefault();
      openMenu();
      const i = items.indexOf(document.activeElement);
      if (e.key === 'Home') items[0].focus();
      if (e.key === 'End') items[items.length - 1].focus();
      if (e.key === 'ArrowDown') items[(i + 1) % items.length].focus();
      if (e.key === 'ArrowUp') items[i <= 0 ? items.length - 1 : i - 1].focus();
    });

    wrap.addEventListener('focusout', (e) => {
      if (!wrap.contains(e.relatedTarget)) closeMenu(false);
    });

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) closeMenu(false);
    });

    items.forEach((item) => {
      item.addEventListener('click', async () => {
        const mode = item.dataset.export;
        closeMenu(true);
        const base = getBaseFilename();
        const meta = getHeaderMeta();

        if (mode === 'md-copy') {
          const md = buildMarkdown();
          await copyMarkdown(md, 'Copied Markdown — paste into Notion, Obsidian, or Feishu');
        } else if (mode === 'md-download') {
          const md = buildMarkdown();
          downloadFile(`${base}.md`, md, 'text/markdown;charset=utf-8');
          showToast(`Downloaded ${base}.md`);
        } else if (mode === 'html-copy') {
          const bodyHtml = buildBodyHtml(null);
          const md = buildMarkdown();
          await copyRichHtml(bodyHtml, md, 'Copied Rich HTML — paste into OneNote, Word, or Apple Notes');
        } else if (mode === 'html-download') {
          showToast('Rendering diagrams…');
          const imageMap = await buildImageMap();
          const bodyHtml = buildBodyHtml(imageMap);
          const fullHtml = wrapStandaloneHtml(meta.title, bodyHtml);
          downloadFile(`${base}.html`, fullHtml, 'text/html;charset=utf-8');
          showToast(`Downloaded ${base}.html`);
        }
      });
    });
  })();

  /* ========================================================================
     Sidebar Bench Timer — injected beneath "On this page" on protocol pages
     - Countdown & Stopwatch (count-up) modes
     - Wall-clock drift-free timing; chime muted by default
     - Live tab title ([MM:SS] / [+MM:SS]), localStorage persistence
     ======================================================================== */
  (function initSidebarTimer() {
    const sidebar = document.querySelector('.proto-sidebar');
    if (!sidebar || !document.querySelector('.proto-header-actions')) return;

    const STORAGE_KEY = 'proto-timer-v2:' + window.location.pathname;
    const BASE_TITLE = document.title;
    const PRESETS = [
      { label: '5m', sec: 5 * 60 },
      { label: '15m', sec: 15 * 60 },
      { label: '30m', sec: 30 * 60 },
      { label: '1h', sec: 60 * 60 },
    ];

    const bellOnSvg = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';
    const bellOffSvg = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

    const details = document.createElement('details');
    details.className = 'proto-timer-details';
    details.open = window.innerWidth > 1024;
    details.innerHTML = `
      <summary class="proto-timer-summary mono">
        <span>Timer</span>
        <span class="proto-timer-summary-live" data-timer-live></span>
      </summary>
      <div class="proto-timer-card" data-timer-card data-mode="countdown">
        <div class="proto-timer-modes" role="tablist" aria-label="Timer mode">
          <button type="button" class="proto-timer-mode active" role="tab" aria-selected="true" data-timer-mode="countdown">Countdown</button>
          <button type="button" class="proto-timer-mode" role="tab" aria-selected="false" data-timer-mode="stopwatch">Stopwatch</button>
        </div>
        <div class="proto-timer-top">
          <div class="proto-timer-display" data-timer-display aria-live="off">15:00</div>
          <button type="button" class="proto-timer-mute" data-timer-mute aria-pressed="true" aria-label="Unmute timer chime" title="Chime off — click to enable">${bellOffSvg}</button>
        </div>
        <div class="proto-timer-bar" aria-hidden="true"><div class="proto-timer-bar-fill" data-timer-fill></div></div>
        <div class="proto-timer-presets" role="group" aria-label="Quick timer presets">
          ${PRESETS.map((p) => `<button type="button" class="proto-timer-chip" data-timer-preset="${p.sec}">${p.label}</button>`).join('')}
        </div>
        <div class="proto-timer-inputs">
          <label class="proto-timer-unit-box">
            <input type="number" min="0" value="0" inputmode="numeric" aria-label="Hours" data-timer-hr />
            <span>h</span>
          </label>
          <label class="proto-timer-unit-box">
            <input type="number" min="0" value="15" inputmode="numeric" aria-label="Minutes" data-timer-min />
            <span>m</span>
          </label>
          <label class="proto-timer-unit-box">
            <input type="number" min="0" value="0" inputmode="numeric" aria-label="Seconds" data-timer-sec />
            <span>s</span>
          </label>
        </div>
        <div class="proto-timer-actions">
          <button type="button" class="proto-timer-start" data-timer-toggle>Start</button>
          <button type="button" class="proto-timer-reset" data-timer-reset>Reset</button>
        </div>
        <div class="proto-timer-status" data-timer-status role="status" aria-live="polite"></div>
      </div>
    `;
    sidebar.appendChild(details);

    const card = details.querySelector('[data-timer-card]');
    const display = details.querySelector('[data-timer-display]');
    const liveSummary = details.querySelector('[data-timer-live]');
    const fill = details.querySelector('[data-timer-fill]');
    const muteBtn = details.querySelector('[data-timer-mute]');
    const hrInput = details.querySelector('[data-timer-hr]');
    const minInput = details.querySelector('[data-timer-min]');
    const secInput = details.querySelector('[data-timer-sec]');
    const toggleBtn = details.querySelector('[data-timer-toggle]');
    const resetBtn = details.querySelector('[data-timer-reset]');
    const statusEl = details.querySelector('[data-timer-status]');
    const presetBtns = Array.from(details.querySelectorAll('[data-timer-preset]'));
    const modeBtns = Array.from(details.querySelectorAll('[data-timer-mode]'));

    let state = {
      mode: 'countdown', // 'countdown' | 'stopwatch'
      totalMs: 15 * 60 * 1000,
      remainingMs: 15 * 60 * 1000,
      endTime: null,
      elapsedMs: 0,
      startTime: null,
      running: false,
      done: false,
      muted: true,
    };
    let tickId = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (!saved) return;
        state.mode = saved.mode === 'stopwatch' ? 'stopwatch' : 'countdown';
        state.muted = typeof saved.muted === 'boolean' ? saved.muted : true;
        if (typeof saved.totalMs === 'number') state.totalMs = Math.max(0, saved.totalMs);

        // Both modes can have a paused value. Only the active one has a live clock.
        state.elapsedMs = Math.max(0, saved.elapsedMs || 0);
        state.remainingMs = Math.min(state.totalMs, Math.max(0, saved.remainingMs ?? state.totalMs));
        state.done = !!saved.done;
        if (!saved.running) return;
        if (state.mode === 'stopwatch' && typeof saved.startTime === 'number') {
          state.startTime = saved.startTime;
          state.running = true;
        } else if (state.mode === 'countdown' && typeof saved.endTime === 'number') {
          state.remainingMs = Math.max(0, saved.endTime - Date.now());
          state.running = state.remainingMs > 0;
          state.endTime = state.running ? saved.endTime : null;
          state.done = !state.running;
        }
      } catch (e) {}
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    function formatTime(ms, roundUp) {
      const totalSec = Math.max(0, roundUp ? Math.ceil(ms / 1000) : Math.floor(ms / 1000));
      const h = Math.floor(totalSec / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      const pad = (n) => String(n).padStart(2, '0');
      return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
    }

    function playChime() {
      if (state.muted) return;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        const notes = [587.33, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          const t0 = ctx.currentTime + idx * 0.16;
          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.45);
        });
        setTimeout(() => { try { ctx.close(); } catch (e) {} }, 1200);
      } catch (e) {}
    }

    function syncInputsToTotal() {
      const totalSec = Math.round(state.totalMs / 1000);
      const h = Math.floor(totalSec / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      hrInput.value = String(h);
      minInput.value = String(m);
      secInput.value = String(s);
    }

    function getCurrentElapsed() {
      if (state.mode === 'stopwatch' && state.running && state.startTime !== null) {
        return Math.max(0, state.elapsedMs + (Date.now() - state.startTime));
      }
      return Math.max(0, state.elapsedMs);
    }

    function render() {
      const isSw = state.mode === 'stopwatch';
      card.setAttribute('data-mode', state.mode);
      modeBtns.forEach((b) => {
        const active = b.dataset.timerMode === state.mode;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (isSw) {
        const elapsed = getCurrentElapsed();
        const text = formatTime(elapsed, false);
        display.textContent = text;
        fill.style.width = '0%';
        card.classList.toggle('is-running', state.running);
        card.classList.remove('is-done');
        toggleBtn.textContent = state.running ? 'Pause' : (elapsed > 0 ? 'Resume' : 'Start');
        statusEl.textContent = '';
        if (state.running) {
          liveSummary.textContent = `+${text}`;
          document.title = `[+${text}] ${BASE_TITLE}`;
        } else {
          liveSummary.textContent = elapsed > 0 ? `+${text}` : '';
          document.title = BASE_TITLE;
        }
      } else {
        const text = formatTime(state.remainingMs, true);
        display.textContent = text;
        const pct = state.totalMs > 0 ? Math.max(0, Math.min(100, (state.remainingMs / state.totalMs) * 100)) : 0;
        fill.style.width = (state.running || state.remainingMs < state.totalMs ? pct : 0) + '%';

        card.classList.toggle('is-running', state.running);
        card.classList.toggle('is-done', state.done);
        toggleBtn.textContent = state.running ? 'Pause' : (state.done ? 'Restart' : (state.remainingMs < state.totalMs && state.remainingMs > 0 ? 'Resume' : 'Start'));
        hrInput.disabled = state.running;
        minInput.disabled = state.running;
        secInput.disabled = state.running;
        statusEl.textContent = state.done ? 'Time is up!' : '';

        const totalSec = Math.round(state.totalMs / 1000);
        presetBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.timerPreset) === totalSec));

        if (state.running) {
          liveSummary.textContent = text;
          document.title = `[${text}] ${BASE_TITLE}`;
        } else if (state.done) {
          liveSummary.textContent = 'Done';
          document.title = `[Done] ${BASE_TITLE}`;
        } else {
          liveSummary.textContent = state.remainingMs < state.totalMs && state.remainingMs > 0 ? text : '';
          document.title = BASE_TITLE;
        }
      }

      muteBtn.setAttribute('aria-pressed', String(state.muted));
      muteBtn.setAttribute('aria-label', state.muted ? 'Unmute timer chime' : 'Mute timer chime');
      muteBtn.setAttribute('title', state.muted ? 'Chime off — click to enable' : 'Chime on — click to mute');
      muteBtn.innerHTML = state.muted ? bellOffSvg : bellOnSvg;
    }

    function stopInterval() {
      if (tickId) {
        clearInterval(tickId);
        tickId = null;
      }
    }

    function tick() {
      if (!state.running) return;
      if (state.mode === 'stopwatch') {
        render();
        return;
      }
      if (state.endTime === null) return;
      const left = state.endTime - Date.now();
      if (left <= 0) {
        state.remainingMs = 0;
        state.endTime = null;
        state.running = false;
        state.done = true;
        stopInterval();
        saveState();
        render();
        playChime();
        showToast('Timer finished!');
      } else {
        state.remainingMs = left;
        render();
      }
    }

    function startTicking() {
      stopInterval();
      tickId = setInterval(tick, 250);
    }

    function readInputsMs() {
      const h = Math.max(0, parseInt(hrInput.value || '0', 10) || 0);
      const m = Math.max(0, parseInt(minInput.value || '0', 10) || 0);
      const s = Math.max(0, parseInt(secInput.value || '0', 10) || 0);
      const maxSec = 99 * 3600 + 59 * 60 + 59;
      const totalSec = Math.min(maxSec, h * 3600 + m * 60 + s);
      return totalSec * 1000;
    }

    function setDuration(ms) {
      stopInterval();
      state.totalMs = ms;
      state.remainingMs = ms;
      state.endTime = null;
      state.running = false;
      state.done = false;
      syncInputsToTotal();
      saveState();
      render();
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.timerMode;
        if (nextMode === state.mode) return;
        // Pause active timer when switching modes cleanly
        if (state.running) {
          if (state.mode === 'stopwatch' && state.startTime !== null) {
            state.elapsedMs = Math.max(0, state.elapsedMs + (Date.now() - state.startTime));
            state.startTime = null;
          } else if (state.mode === 'countdown' && state.endTime !== null) {
            state.remainingMs = Math.max(0, state.endTime - Date.now());
            state.endTime = null;
          }
          state.running = false;
          stopInterval();
        }
        state.mode = nextMode;
        saveState();
        render();
      });
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setDuration(Number(btn.dataset.timerPreset) * 1000);
      });
    });

    [hrInput, minInput, secInput].forEach((inp) => {
      const applyNormalized = () => {
        if (state.running || state.mode === 'stopwatch') return;
        const ms = readInputsMs();
        if (ms !== state.totalMs) setDuration(ms);
        else syncInputsToTotal();
      };
      inp.addEventListener('change', applyNormalized);
      inp.addEventListener('blur', applyNormalized);
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !state.running && state.mode === 'countdown') {
          const ms = readInputsMs();
          if (ms > 0) {
            applyNormalized();
            toggleBtn.click();
          }
        }
      });
    });

    toggleBtn.addEventListener('click', () => {
      if (state.mode === 'stopwatch') {
        if (state.running) {
          state.elapsedMs = getCurrentElapsed();
          state.startTime = null;
          state.running = false;
          stopInterval();
        } else {
          state.startTime = Date.now();
          state.running = true;
          startTicking();
        }
        saveState();
        render();
        return;
      }

      if (state.running) {
        state.remainingMs = Math.max(0, state.endTime - Date.now());
        state.endTime = null;
        state.running = false;
        stopInterval();
        saveState();
        render();
        return;
      }
      if (state.done || state.remainingMs <= 0) {
        const ms = readInputsMs() || state.totalMs;
        if (ms <= 0) return;
        state.totalMs = ms;
        state.remainingMs = ms;
        state.done = false;
        syncInputsToTotal();
      } else if (state.remainingMs === state.totalMs) {
        const ms = readInputsMs();
        if (ms <= 0) return;
        state.totalMs = ms;
        state.remainingMs = ms;
        syncInputsToTotal();
      }
      state.running = true;
      state.endTime = Date.now() + state.remainingMs;
      saveState();
      render();
      startTicking();
    });

    resetBtn.addEventListener('click', () => {
      if (state.mode === 'stopwatch') {
        stopInterval();
        state.elapsedMs = 0;
        state.startTime = null;
        state.running = false;
        saveState();
        render();
        return;
      }
      const ms = readInputsMs() || state.totalMs || 15 * 60 * 1000;
      setDuration(ms);
    });

    muteBtn.addEventListener('click', () => {
      state.muted = !state.muted;
      saveState();
      render();
      showToast(state.muted ? 'Timer chime muted' : 'Timer chime enabled');
    });

    let wasDesktop = window.innerWidth > 1024;
    window.addEventListener('resize', () => {
      const isDesktop = window.innerWidth > 1024;
      if (isDesktop !== wasDesktop) {
        details.open = isDesktop;
        wasDesktop = isDesktop;
      }
    });

    loadState();
    syncInputsToTotal();
    render();
    if (state.running) startTicking();
  })();

  /* Dynamic per-protocol PDF running header (pages 2..N; page 1 stays clean) */
  (function initPrintHeader() {
    const titleEl = document.querySelector('.proto-title');
    if (!titleEl) return;
    const escCss = (s) => (s || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim().replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    const title = escCss(titleEl.textContent);
    const pills = Array.from(document.querySelectorAll('.proto-meta .proto-meta-pill'))
      .filter((el) => !el.classList.contains('pdf-pill'))
      .map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim());
    const rev = pills.find((p) => /^rev\./i.test(p)) || '';
    const updated = pills.find((p) => /^Updated\b/i.test(p)) || '';
    const leftText = rev ? `${title} · ${escCss(rev)}` : title;
    const rightText = updated ? `Hongjiang Liu · ${escCss(updated.replace(/^Updated\s+/i, ''))}` : 'Hongjiang Liu · liuhj.org';
    const style = document.createElement('style');
    style.id = 'proto-print-header';
    style.textContent = `@page { @top-left { content: "${leftText}"; white-space: nowrap; } @top-right { content: "${rightText}"; white-space: nowrap; } } @page :first { margin-top: 0.4in; @top-left { content: none; margin: 0; padding: 0; } @top-right { content: none; margin: 0; padding: 0; } }`;
    document.head.appendChild(style);
  })();

  /* ========================================================================
     Inline cross-protocol reference buttons + hover preview popover
     - Enhances every sibling *.html link inside .proto-content (except nav)
     - Uses protocols/catalog.js as single source of truth + cached section
       heading lookup for anchored links (e.g. buffers.html#tris-hcl)
     ======================================================================== */
  (function initProtocolRefs() {
    const contentEl = document.querySelector('.proto-content');
    if (!contentEl) return;

    const REF_RE = /^(?:https:\/\/liuhj\.org\/protocols\/)?([a-z0-9-]+\.html)(?:#([a-z0-9-]+))?$/i;
    const PAPER_SVG =
      '<svg class="proto-ref-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M9.5 1.75H4a1.25 1.25 0 0 0-1.25 1.25v10A1.25 1.25 0 0 0 4 14.25h8a1.25 1.25 0 0 0 1.25-1.25V5.5L9.5 1.75z"></path>' +
      '<path d="M9.25 1.9V5.75h3.85"></path>' +
      '<line x1="5.25" y1="8.75" x2="10.75" y2="8.75"></line>' +
      '<line x1="5.25" y1="11.25" x2="9.25" y2="11.25"></line>' +
      '</svg>';

    const links = Array.from(contentEl.querySelectorAll('a[href]')).filter((a) => {
      if (a.closest('.proto-footer-nav, .proto-header-actions, .proto-toc, .proto-ref-preview')) return false;
      if (a.classList.contains('proto-ref') || a.classList.contains('btn-primary') || a.classList.contains('btn-secondary') || a.classList.contains('proto-meta-pill')) return false;
      const href = (a.getAttribute('href') || '').trim();
      const m = href.match(REF_RE);
      if (!m || m[1].toLowerCase() === 'index.html') return false;
      return true;
    });

    if (!links.length) return;

    function stripTrailingArrow(el) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let lastText = null;
      while (walker.nextNode()) {
        if (walker.currentNode.nodeValue && walker.currentNode.nodeValue.trim() !== '') {
          lastText = walker.currentNode;
        }
      }
      if (lastText) {
        lastText.nodeValue = lastText.nodeValue.replace(/\s*→\s*$/, '');
      }
    }

    links.forEach((a) => {
      const m = (a.getAttribute('href') || '').trim().match(REF_RE);
      a.classList.add('proto-ref');
      a.dataset.protoFile = m[1];
      if (m[2]) a.dataset.protoAnchor = m[2];
      stripTrailingArrow(a);
      a.insertAdjacentHTML('afterbegin', PAPER_SVG + '&#8288;');
    });

    let catalogMap = null;
    let catalogPromise = null;
    const sectionCache = new Map();
    const docCache = new Map();

    function buildCatalogMap() {
      const map = new Map();
      (window.PROTOCOLS_CATALOG || []).forEach((grp) => {
        (grp.available || []).forEach((item) => {
          map.set(item.file, {
            category: grp.title || grp.category || 'Protocol',
            title: item.title,
            rev: item.rev || '',
            updated: item.updated || '',
            meta: item.meta || '',
            summary: item.summary || '',
          });
        });
      });
      (window.HOWTO_GUIDES || []).forEach((g) => {
        map.set(g.file, {
          category: 'Guide',
          title: g.title,
          rev: g.rev || '',
          updated: g.updated || '',
          meta: 'Formatting standard',
          summary: g.desc || '',
        });
      });
      return map;
    }

    function ensureCatalog() {
      if (catalogMap) return Promise.resolve(catalogMap);
      if (window.PROTOCOLS_CATALOG) {
        catalogMap = buildCatalogMap();
        return Promise.resolve(catalogMap);
      }
      if (catalogPromise) return catalogPromise;
      catalogPromise = new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = 'catalog.js?v=20270101-1';
        s.async = true;
        s.onload = () => {
          catalogMap = buildCatalogMap();
          resolve(catalogMap);
        };
        s.onerror = () => resolve(new Map());
        document.head.appendChild(s);
      });
      return catalogPromise;
    }

    function humanizeAnchor(anchor) {
      if (!anchor) return '';
      return anchor.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    }

    function fetchSectionInfo(file, anchor) {
      const key = `${file}#${anchor}`;
      if (sectionCache.has(key)) return sectionCache.get(key);
      if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
        return Promise.resolve(null);
      }
      const p = (docCache.has(file)
        ? docCache.get(file)
        : (() => {
            const fp = fetch(file, { credentials: 'same-origin' })
              .then((r) => (r.ok ? r.text() : null))
              .then((txt) => (txt ? new DOMParser().parseFromString(txt, 'text/html') : null))
              .catch(() => null);
            docCache.set(file, fp);
            return fp;
          })()
      ).then((doc) => {
        if (!doc) return null;
        const target = doc.getElementById(anchor);
        if (!target) return null;
        let headingEl = target.matches('h2, h3, h4, summary')
          ? target
          : target.querySelector('h2, h3, h4, .recipe-title, summary');
        let heading = '';
        if (headingEl) {
          const clone = headingEl.cloneNode(true);
          clone.querySelectorAll('.link-anchor-btn, .copy-anchor, button, svg, .recipe-controls').forEach((n) => n.remove());
          heading = (clone.textContent || '').replace(/\s+/g, ' ').trim();
        }
        let detail = '';
        const tagsEl = target.querySelector('.recipe-tags, .proto-subtitle, .reagent-note');
        if (tagsEl) {
          detail = (tagsEl.textContent || '').replace(/\s+/g, ' ').trim();
        }
        if (!detail) {
          const pEl = target.querySelector('p');
          if (pEl) detail = (pEl.textContent || '').replace(/\s+/g, ' ').trim();
        }
        return heading || detail ? { heading, detail } : null;
      });
      sectionCache.set(key, p);
      return p;
    }

    // Single floating preview card attached to body (never affects exports or layout)
    const preview = document.createElement('div');
    preview.className = 'proto-ref-preview';
    preview.id = 'proto-ref-preview';
    preview.setAttribute('role', 'tooltip');
    preview.setAttribute('aria-hidden', 'true');
    document.body.appendChild(preview);

    let activeLink = null;
    let openTimer = null;
    let closeTimer = null;
    let renderToken = 0;

    function esc(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function positionPreview(link) {
      const r = link.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pad = 12;
      const gap = 8;
      // Measure rendered size
      const pr = preview.getBoundingClientRect();
      const pw = pr.width || 308;
      const ph = pr.height || 120;
      let left = r.left + r.width / 2 - pw / 2;
      if (left < pad) left = pad;
      if (left + pw > vw - pad) left = vw - pad - pw;
      const placeAbove = r.top >= ph + gap + pad || (vh - r.bottom < ph + gap + pad && r.top > vh - r.bottom);
      const top = placeAbove ? Math.max(pad, r.top - ph - gap) : Math.min(vh - ph - pad, r.bottom + gap);
      preview.style.left = `${Math.round(left)}px`;
      preview.style.top = `${Math.round(top)}px`;
    }

    function renderPreviewHtml(info, file, anchor, sec) {
      const cat = info ? info.category : 'Protocol';
      const title = info ? info.title : file.replace(/\.html$/i, '').replace(/-/g, ' ');
      const rev = info && info.rev ? `<span class="proto-ref-preview-rev">${esc(info.rev)}</span>` : '';
      const secLabel = sec && sec.heading ? sec.heading : humanizeAnchor(anchor);
      const secHtml = anchor ? `<div class="proto-ref-preview-section">§ ${esc(secLabel)}</div>` : '';
      const summaryText = (sec && sec.detail && sec.detail.length > 18) ? sec.detail : (info ? info.summary : '');
      const summaryHtml = summaryText ? `<p class="proto-ref-preview-summary">${esc(summaryText)}</p>` : '';
      const footLeft = [info && info.meta, info && info.updated ? `Updated ${info.updated}` : '']
        .filter(Boolean)
        .join(' · ');
      return (
        `<div class="proto-ref-preview-top">` +
          `<span class="proto-ref-preview-cat">` +
            `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
              `<path d="M9.5 1.75H4a1.25 1.25 0 0 0-1.25 1.25v10A1.25 1.25 0 0 0 4 14.25h8a1.25 1.25 0 0 0 1.25-1.25V5.5L9.5 1.75z"></path>` +
              `<path d="M9.25 1.9V5.75h3.85"></path>` +
            `</svg>` +
            `${esc(cat)}` +
          `</span>` +
          rev +
        `</div>` +
        `<p class="proto-ref-preview-title">${esc(title)}</p>` +
        secHtml +
        summaryHtml +
        `<div class="proto-ref-preview-foot">` +
          `<span>${esc(footLeft || file)}</span>` +
          `<span class="proto-ref-preview-cta">Open →</span>` +
        `</div>`
      );
    }

    function showFor(link) {
      const file = link.dataset.protoFile;
      const anchor = link.dataset.protoAnchor || '';
      const tok = ++renderToken;
      activeLink = link;
      link.setAttribute('aria-describedby', preview.id);

      ensureCatalog().then((map) => {
        if (tok !== renderToken || activeLink !== link) return;
        const info = map.get(file) || null;
        preview.innerHTML = renderPreviewHtml(info, file, anchor, null);
        preview.setAttribute('aria-hidden', 'false');
        positionPreview(link);
        preview.classList.add('is-visible');

        if (anchor) {
          fetchSectionInfo(file, anchor).then((sec) => {
            if (!sec || tok !== renderToken || activeLink !== link) return;
            preview.innerHTML = renderPreviewHtml(info, file, anchor, sec);
            positionPreview(link);
          });
        }
      });
    }

    function hidePreview() {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      renderToken += 1;
      if (activeLink) {
        activeLink.removeAttribute('aria-describedby');
        activeLink = null;
      }
      preview.classList.remove('is-visible');
      preview.setAttribute('aria-hidden', 'true');
    }

    function scheduleShow(link, delay) {
      clearTimeout(closeTimer);
      clearTimeout(openTimer);
      openTimer = setTimeout(() => showFor(link), delay);
    }

    function scheduleHide() {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      closeTimer = setTimeout(hidePreview, 90);
    }

    links.forEach((link) => {
      link.addEventListener('pointerenter', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
        scheduleShow(link, 90);
      });
      link.addEventListener('pointerleave', scheduleHide);
      link.addEventListener('focus', () => {
        try {
          if (!link.matches(':focus-visible')) return;
        } catch (err) {}
        scheduleShow(link, 60);
      });
      link.addEventListener('blur', hidePreview);
    });

    document.addEventListener('scroll', hidePreview, true);
    window.addEventListener('resize', hidePreview);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hidePreview();
    });

    // Preload catalog quietly so the very first hover renders instantaneously
    ensureCatalog();
  })();
})();
