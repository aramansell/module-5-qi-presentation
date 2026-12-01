(function () {
  'use strict';

  function initReveal() {
    Reveal.initialize({
      width: 1280,
      height: 720,
      margin: 0.04,
      minScale: 0.2,
      maxScale: 2.0,
      center: false,
      hash: true,
      slideNumber: 'c/t',
      transition: 'slide',
      backgroundTransition: 'fade',
      navigationMode: 'default',
      plugins: [RevealNotes, RevealZoom, RevealSearch]
    });

    // Stop any playing YouTube video cleanly when leaving a video slide
    Reveal.on('slidechanged', function (event) {
      if (!event.previousSlide) return;
      var frames = event.previousSlide.querySelectorAll('iframe');
      frames.forEach(function (frame) {
        if (frame.src && frame.src.indexOf('youtube') !== -1) {
          var currentSrc = frame.src;
          frame.src = currentSrc;
        }
      });
    });
  }

  function initSwissCheese() {
    var btnHazard = document.getElementById('btn-swiss-hazard');
    var btnDefend = document.getElementById('btn-swiss-defend');
    var hazardLine = document.getElementById('hazard-trajectory');
    var defenseGroup = document.getElementById('defense-trajectory');
    var caption = document.getElementById('swiss-caption');

    var hole1 = document.getElementById('hole-1');
    var hole2 = document.getElementById('hole-2');
    var hole3 = document.getElementById('hole-3');
    var hole4 = document.getElementById('hole-4');

    var txt1 = document.getElementById('hole-1-txt');
    var txt2 = document.getElementById('hole-2-txt');
    var txt3 = document.getElementById('hole-3-txt');
    var txt4 = document.getElementById('hole-4-txt');

    var outBox = document.getElementById('swiss-outcome-box');
    var outTitle = document.getElementById('swiss-outcome-title');
    var outL1 = document.getElementById('swiss-outcome-line1');
    var outL2 = document.getElementById('swiss-outcome-line2');

    if (!btnHazard || !btnDefend) return;

    function setState(mode) {
      var defended = mode === 'defended';
      btnHazard.classList.toggle('active', !defended);
      btnDefend.classList.toggle('active', defended);

      if (defended) {
        // Shift and shrink holes so defense layers intercept the risk
        hole1.setAttribute('cy', '86');
        hole1.setAttribute('rx', '20');
        hole1.setAttribute('ry', '15');
        hole2.setAttribute('cy', '184');
        hole2.setAttribute('rx', '16');
        hole2.setAttribute('ry', '12');
        hole3.setAttribute('cy', '92');
        hole3.setAttribute('rx', '14');
        hole3.setAttribute('ry', '11');
        hole4.setAttribute('cy', '180');
        hole4.setAttribute('rx', '14');
        hole4.setAttribute('ry', '11');

        txt1.textContent = 'Portal prompt added';
        txt2.textContent = 'Rooming SDOH cue';
        txt3.textContent = 'EHR .ONCSDOH';
        txt4.textContent = 'Auto SW referral';

        hazardLine.style.display = 'none';
        defenseGroup.style.display = 'block';

        outBox.setAttribute('fill', '#E6F7F5');
        outBox.setAttribute('stroke', '#0D9488');
        outTitle.setAttribute('fill', '#095C54');
        outTitle.textContent = 'NEED ADDRESSED';
        outL1.textContent = 'Transit voucher &';
        outL2.textContent = 'copay aid arranged';

        caption.className = 'swiss-caption defended';
        caption.innerHTML = '<strong>System Defenses Active:</strong> Even if a pre-visit portal screen is missed, standardized rooming cues, an accessible <span class="mono">.ONCSDOH</span> dot phrase, and closed-loop Social Work triggers intercept the gap.';
      } else {
        // Align all four holes along cy = 118 (trajectory y = 54 + 118 = 172)
        [hole1, hole2, hole3, hole4].forEach(function (hole) {
          hole.setAttribute('cy', '118');
          hole.setAttribute('rx', '28');
          hole.setAttribute('ry', '21');
        });

        txt1.textContent = 'No portal SDOH';
        txt2.textContent = 'No screening cue';
        txt3.textContent = 'Buried EHR tabs';
        txt4.textContent = 'Ad-hoc messaging';

        hazardLine.style.display = 'block';
        defenseGroup.style.display = 'none';

        outBox.setAttribute('fill', '#FBECEB');
        outBox.setAttribute('stroke', '#C0504D');
        outTitle.setAttribute('fill', '#9A3835');
        outTitle.textContent = 'MISSED CARE GAP';
        outL1.textContent = 'Missed chemo cycle';
        outL2.textContent = '& unaddressed distress';

        caption.className = 'swiss-caption hazard';
        caption.innerHTML = '<strong>Aligned Holes:</strong> Without standardized portal screening, rooming prompts, an accessible EHR dot phrase, or closed-loop referral triggers, social risk passes straight through to missed oncology care.';
      }
    }

    btnHazard.addEventListener('click', function () { setState('hazard'); });
    btnDefend.addEventListener('click', function () { setState('defended'); });
  }

  function initMeasureQuiz() {
    var quiz = document.getElementById('measure-quiz');
    var scoreEl = document.getElementById('quiz-score');
    var resetBtn = document.getElementById('quiz-reset');
    if (!quiz) return;

    var rows = Array.prototype.slice.call(quiz.querySelectorAll('.quiz-row'));

    function updateScore() {
      var correctCount = rows.filter(function (row) {
        return row.dataset.state === 'correct';
      }).length;
      scoreEl.textContent = 'Score: ' + correctCount + ' / ' + rows.length;
    }

    rows.forEach(function (row) {
      var answer = row.dataset.answer;
      var rationale = row.dataset.rationale;
      var feedback = row.querySelector('.quiz-feedback');
      var buttons = Array.prototype.slice.call(row.querySelectorAll('.q-choice'));

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var choice = btn.dataset.choice;
          buttons.forEach(function (b) {
            b.classList.remove('selected-right', 'selected-wrong');
          });

          if (choice === answer) {
            btn.classList.add('selected-right');
            row.dataset.state = 'correct';
            feedback.className = 'quiz-feedback show correct';
            feedback.textContent = rationale;
          } else {
            btn.classList.add('selected-wrong');
            row.dataset.state = 'wrong';
            feedback.className = 'quiz-feedback show wrong';
            feedback.textContent = 'Not quite — try again! Ask whether this measures the end result (Outcome), workflow step execution (Process), or unintended side effect (Balancing).';
          }
          updateScore();
        });
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        rows.forEach(function (row) {
          delete row.dataset.state;
          var feedback = row.querySelector('.quiz-feedback');
          feedback.className = 'quiz-feedback';
          feedback.textContent = '';
          row.querySelectorAll('.q-choice').forEach(function (b) {
            b.classList.remove('selected-right', 'selected-wrong');
          });
        });
        updateScore();
      });
    }
  }

  function initDiagnostics() {
    var tabFish = document.getElementById('tab-fishbone');
    var tabWhys = document.getElementById('tab-whys');
    var panelFish = document.getElementById('panel-fishbone');
    var panelWhys = document.getElementById('panel-whys');

    if (tabFish && tabWhys && panelFish && panelWhys) {
      tabFish.addEventListener('click', function () {
        tabFish.classList.add('primary', 'active');
        tabWhys.classList.remove('primary', 'active');
        panelFish.classList.remove('hidden');
        panelWhys.classList.add('hidden');
      });

      tabWhys.addEventListener('click', function () {
        tabWhys.classList.add('primary', 'active');
        tabFish.classList.remove('primary', 'active');
        panelWhys.classList.remove('hidden');
        panelFish.classList.add('hidden');
      });
    }

    var ladder = document.getElementById('whys-ladder');
    var btnNext = document.getElementById('btn-why-next');
    var btnAll = document.getElementById('btn-why-all');
    var btnReset = document.getElementById('btn-why-reset');
    if (!ladder) return;

    var steps = Array.prototype.slice.call(ladder.querySelectorAll('.why-step'));
    var revealedCount = 1;

    function renderSteps() {
      steps.forEach(function (step, idx) {
        step.classList.toggle('locked', idx >= revealedCount);
      });
      if (btnNext) {
        btnNext.disabled = revealedCount >= steps.length;
        btnNext.textContent = revealedCount >= steps.length ? 'Root Cause Reached ✓' : 'Reveal Next Why →';
      }
    }

    if (btnNext) {
      btnNext.addEventListener('click', function () {
        if (revealedCount < steps.length) {
          revealedCount += 1;
          renderSteps();
        }
      });
    }

    if (btnAll) {
      btnAll.addEventListener('click', function () {
        revealedCount = steps.length;
        renderSteps();
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', function () {
        revealedCount = 1;
        renderSteps();
      });
    }

    renderSteps();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initDeliverableBuilder() {
    var root = document.getElementById('deliverable-builder');
    if (!root) return;

    var fields = {
      metric: document.getElementById('aim-metric'),
      pop: document.getElementById('aim-pop'),
      base: document.getElementById('aim-base'),
      target: document.getElementById('aim-target'),
      time: document.getElementById('aim-time'),
      intervention: document.getElementById('pdsa-intervention'),
      scope: document.getElementById('pdsa-scope'),
      prediction: document.getElementById('pdsa-prediction'),
      process: document.getElementById('pdsa-process'),
      outcome: document.getElementById('pdsa-outcome'),
      balancing: document.getElementById('pdsa-balancing'),
      act: document.getElementById('pdsa-act')
    };

    var previewEl = document.getElementById('aim-preview-text');
    var badgesEl = document.getElementById('smart-badges');
    var toastEl = document.getElementById('copy-toast');

    // Prevent Reveal.js keyboard shortcuts from intercepting typing inside builder controls
    root.querySelectorAll('input, textarea, select').forEach(function (el) {
      ['keydown', 'keyup', 'keypress'].forEach(function (evtName) {
        el.addEventListener(evtName, function (e) {
          e.stopPropagation();
        });
      });
    });

    function buildAimSentence() {
      var m = fields.metric.value.trim();
      var p = fields.pop.value.trim();
      var b = fields.base.value.trim();
      var t = fields.target.value.trim();
      var w = fields.time.value.trim();

      if (!m && !p && !b && !t && !w) {
        return 'Fill in the fields above (or click “Load SDOH Example”) to generate your draft SMART aim statement.';
      }
      return (
        'Increase ' + (m || '[target outcome/behavior]') +
        ' among ' + (p || '[eligible patient population & setting]') +
        ' from ' + (b || '[baseline]') +
        ' to ' + (t || '[target]') +
        ' within ' + (w || '[timeframe]') + '.'
      );
    }

    function updateBuilder() {
      previewEl.textContent = buildAimSentence();

      var checks = {
        S: Boolean(fields.metric.value.trim() && fields.pop.value.trim()),
        M: Boolean(fields.base.value.trim() && fields.target.value.trim()),
        A: Boolean(fields.scope.value.trim() || fields.intervention.value.trim()),
        R: Boolean(fields.pop.value.trim() && fields.outcome.value.trim()),
        T: Boolean(fields.time.value.trim())
      };

      badgesEl.querySelectorAll('.smart-badge').forEach(function (badge) {
        var key = badge.dataset.k;
        badge.classList.toggle('on', Boolean(checks[key]));
      });
    }

    Object.keys(fields).forEach(function (k) {
      fields[k].addEventListener('input', updateBuilder);
    });

    document.getElementById('btn-load-demo').addEventListener('click', function () {
      fields.metric.value = 'documented SDOH screening';
      fields.pop.value = 'eligible patients in the outpatient hematology/oncology clinic';
      fields.base.value = '30%';
      fields.target.value = '70%';
      fields.time.value = '12 weeks';
      fields.intervention.value = 'Standardized EHR dot phrase (.ONCSDOH)';
      fields.scope.value = '1 APP, 10 visits, Tuesday AM clinic';
      fields.prediction.value = '≥70% of eligible encounters use .ONCSDOH with ≤60 seconds added charting time.';
      fields.process.value = '% visits using .ONCSDOH';
      fields.outcome.value = '% pts w/ SDOH screen';
      fields.balancing.value = 'Added charting sec/visit';
      fields.act.value = 'Adopt if ≥70% & ≤60s; adapt dropdowns + MA rooming cue if missed during complex toxicity visits.';
      updateBuilder();
    });

    document.getElementById('btn-clear-builder').addEventListener('click', function () {
      Object.keys(fields).forEach(function (k) {
        fields[k].value = '';
      });
      updateBuilder();
    });

    function formatSummaryText() {
      return [
        'KCI APP HEMATOLOGY/ONCOLOGY FELLOWSHIP — MODULE 5 LEARNING DELIVERABLE',
        '=======================================================================',
        '1. DRAFT QI AIM STATEMENT',
        buildAimSentence(),
        '',
        '2. PROPOSED SMALL-SCALE PDSA CYCLE (CYCLE 1)',
        '- Intervention: ' + (fields.intervention.value.trim() || '[Not specified]'),
        '- Plan (Scope): ' + (fields.scope.value.trim() || '[Not specified]'),
        '- Plan (Prediction): ' + (fields.prediction.value.trim() || '[Not specified]'),
        '- Process Measure: ' + (fields.process.value.trim() || '[Not specified]'),
        '- Outcome Measure: ' + (fields.outcome.value.trim() || '[Not specified]'),
        '- Balancing Measure: ' + (fields.balancing.value.trim() || '[Not specified]'),
        '- Study / Act Decision Criteria: ' + (fields.act.value.trim() || '[Not specified]')
      ].join('\n');
    }

    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      setTimeout(function () {
        toastEl.classList.remove('show');
      }, 2400);
    }

    document.getElementById('btn-copy-deliverable').addEventListener('click', function () {
      var text = formatSummaryText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast('Copied to clipboard!');
        }).catch(function () {
          fallbackCopy(text);
        });
      } else {
        fallbackCopy(text);
      }
    });

    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Copied to clipboard!');
      } catch (err) {
        showToast('Select and copy manually.');
      }
      document.body.removeChild(ta);
    }

    document.getElementById('btn-print-deliverable').addEventListener('click', function () {
      var win = window.open('', '_blank', 'width=860,height=720');
      if (!win) {
        window.print();
        return;
      }
      var html = '<!doctype html><html><head><meta charset="utf-8"><title>Module 5 QI Deliverable Worksheet</title>' +
        '<style>' +
        'body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#132238;padding:36px;max-width:760px;margin:0 auto;line-height:1.5;}' +
        'h1{color:#17365D;font-size:22px;margin:0 0 4px;}' +
        '.sub{color:#4A5E78;font-size:13px;margin-bottom:22px;padding-bottom:12px;border-bottom:2px solid #D9E4EF;}' +
        '.box{border:1px solid #B8CCE0;border-radius:10px;padding:16px 18px;margin-bottom:18px;background:#F8FAFC;}' +
        'h2{color:#17365D;font-size:15px;text-transform:uppercase;letter-spacing:0.06em;margin:0 0 10px;}' +
        'p{margin:0 0 8px;font-size:14px;}' +
        'strong{color:#17365D;}' +
        '@media print{body{padding:12px;}}' +
        '</style></head><body>' +
        '<h1>Module 5: QI Aim Statement &amp; Proposed PDSA Cycle</h1>' +
        '<div class="sub">KCI APP Hematology/Oncology Fellowship &nbsp;|&nbsp; Program Year 5 (2027)</div>' +
        '<div class="box"><h2>1. Draft SMART Aim Statement</h2><p style="font-size:16px;font-weight:600;">' + escapeHtml(buildAimSentence()) + '</p></div>' +
        '<div class="box"><h2>2. Proposed PDSA Cycle 1</h2>' +
        '<p><strong>Planned Intervention:</strong> ' + escapeHtml(fields.intervention.value || '—') + '</p>' +
        '<p><strong>Plan — Small-Scale Scope:</strong> ' + escapeHtml(fields.scope.value || '—') + '</p>' +
        '<p><strong>Plan — Prediction:</strong> ' + escapeHtml(fields.prediction.value || '—') + '</p>' +
        '<p><strong>Process Measure:</strong> ' + escapeHtml(fields.process.value || '—') + '</p>' +
        '<p><strong>Outcome Measure:</strong> ' + escapeHtml(fields.outcome.value || '—') + '</p>' +
        '<p><strong>Balancing Measure:</strong> ' + escapeHtml(fields.balancing.value || '—') + '</p>' +
        '<p><strong>Study &amp; Act Criteria:</strong> ' + escapeHtml(fields.act.value || '—') + '</p>' +
        '</div>' +
        '</body></html>';

      win.document.open();
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(function () { win.print(); }, 250);
    });

    updateBuilder();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    initSwissCheese();
    initMeasureQuiz();
    initDiagnostics();
    initDeliverableBuilder();
  });
})();
