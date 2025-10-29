// IHWP Assessment: simple prakriti inference for physical and mental constitutions
(function () {
  const ASSESS_KEY_PREFIX = 'ihwp_assessment:';

  function saveAssessment(email, data) {
    localStorage.setItem(ASSESS_KEY_PREFIX + email, JSON.stringify(data));
  }
  function loadAssessment(email) {
    try { return JSON.parse(localStorage.getItem(ASSESS_KEY_PREFIX + email)) || null; } catch { return null; }
  }

  // Simple scoring utility
  function dominant(scores) {
    let maxKey = null; let maxVal = -Infinity;
    for (const [k, v] of Object.entries(scores)) {
      if (v > maxVal) { maxVal = v; maxKey = k; }
    }
    return [maxKey, maxVal];
  }

  // Recommendations map
  const RECS = {
    physical: {
      Vata: {
        strengths: ['Creative', 'Energetic', 'Quick learner'],
        tips: ['Warm, cooked meals', 'Regular routine', 'Gentle, grounding yoga']
      },
      Pitta: {
        strengths: ['Focused', 'Determined', 'Efficient'],
        tips: ['Cooling foods', 'Avoid overwork', 'Moderate intensity yoga']
      },
      Kapha: {
        strengths: ['Stable', 'Calm', 'Enduring'],
        tips: ['Light, spicy foods', 'Active routine', 'Dynamic, stimulating yoga']
      }
    },
    mental: {
      Sattva: {
        strengths: ['Balanced', 'Clear', 'Compassionate'],
        tips: ['Mindfulness practice', 'Service & gratitude', 'Light, fresh diet']
      },
      Rajas: {
        strengths: ['Ambitious', 'Driven', 'Dynamic'],
        tips: ['Rest breaks', 'Breathwork', 'Reduce stimulants']
      },
      Tamas: {
        strengths: ['Grounded', 'Patient', 'Resilient'],
        tips: ['Morning sunlight', 'Light movement', 'Colorful, fresh foods']
      }
    }
  };

  // Infer from answers
  function scorePhysical(formData) {
    const s = { Vata: 0, Pitta: 0, Kapha: 0 };
    const map = {
      bodyFrame: { light: 'Vata', medium: 'Pitta', heavy: 'Kapha' },
      skin: { dry: 'Vata', warm: 'Pitta', oily: 'Kapha' },
      appetite: { variable: 'Vata', strong: 'Pitta', slow: 'Kapha' },
      climate: { cold: 'Vata', heat: 'Pitta', damp: 'Kapha' },
      energy: { bursts: 'Vata', steadyHigh: 'Pitta', steadyLow: 'Kapha' }
    };
    for (const [q, choices] of Object.entries(map)) {
      const val = formData.get(q);
      const dosha = choices[val];
      if (dosha) s[dosha] += 1;
    }
    return s;
  }

  function scoreMental(formData) {
    const s = { Sattva: 0, Rajas: 0, Tamas: 0 };
    const map = {
      mood: { calm: 'Sattva', driven: 'Rajas', dull: 'Tamas' },
      sleep: { deep: 'Sattva', interrupted: 'Rajas', excessive: 'Tamas' },
      focus: { clear: 'Sattva', scattered: 'Rajas', sluggish: 'Tamas' },
      social: { compassionate: 'Sattva', competitive: 'Rajas', withdrawn: 'Tamas' },
      stress: { mindful: 'Sattva', reactive: 'Rajas', avoidant: 'Tamas' }
    };
    for (const [q, choices] of Object.entries(map)) {
      const val = formData.get(q);
      const guna = choices[val];
      if (guna) s[guna] += 1;
    }
    return s;
  }

  function computeResults(form) {
    const fd = new FormData(form);
    const physScores = scorePhysical(fd);
    const mentScores = scoreMental(fd);
    const [physType] = dominant(physScores);
    const [mentType] = dominant(mentScores);
    return { physScores, mentScores, physType, mentType, date: Date.now() };
  }

  function renderSummary(outEl, res) {
    const phys = RECS.physical[res.physType] || { strengths: [], tips: [] };
    const ment = RECS.mental[res.mentType] || { strengths: [], tips: [] };
    outEl.innerHTML = `
      <div class="grid cols-3">
        <div class="stat"><div class="value">${res.physType || '—'}</div><div class="label">Physical Prakriti</div></div>
        <div class="stat"><div class="value">${res.mentType || '—'}</div><div class="label">Mental Prakriti</div></div>
        <div class="stat"><div class="value">${new Date(res.date).toLocaleDateString()}</div><div class="label">Assessed On</div></div>
      </div>
      <h3>Strengths</h3>
      <ul>
        ${[...phys.strengths, ...ment.strengths].map(s => `<li>${s}</li>`).join('')}
      </ul>
      <h3>Recommendations</h3>
      <ul>
        ${[...phys.tips, ...ment.tips].map(s => `<li>${s}</li>`).join('')}
      </ul>
      <div class="inline">
        <a class="btn" href="diet-chart.html">View Diet Chart</a>
        <a class="btn" href="yoga-routine.html">View Yoga Routine</a>
        <a class="btn" href="schedule.html">Generate Daily Schedule</a>
      </div>
    `;
  }

  window.IHWPA = {
    computeResults,
    saveResultsToProfile(results) {
      const email = IHWPAuth.getSessionEmail();
      if (!email) throw new Error('Not authenticated');
      saveAssessment(email, results);
      IHWPAuth.updateProfile({
        prakritiPhysical: results.physType,
        prakritiMental: results.mentType,
        assessment: results
      });
    },
    getLastResults() {
      const email = IHWPAuth.getSessionEmail();
      if (!email) return null;
      return loadAssessment(email);
    },
    renderSummary
  };
})();


