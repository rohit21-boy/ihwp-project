// IHWP Dashboard interactions
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    IHWPAuth.requireAuth();

    const email = IHWPAuth.getSessionEmail();
    const profile = IHWPAuth.getProfile(email) || {};

    const userNameEl = document.getElementById('userName');
    const physTypeEl = document.getElementById('physType');
    const mentTypeEl = document.getElementById('mentType');
    const goalEl = document.getElementById('goal');
    const logoutBtn = document.getElementById('logoutBtn');

    if (userNameEl) userNameEl.textContent = profile.name || 'User';
    if (goalEl) goalEl.textContent = profile.goal || 'General Wellness';
    if (physTypeEl) physTypeEl.textContent = profile.prakritiPhysical || 'Not set';
    if (mentTypeEl) mentTypeEl.textContent = profile.prakritiMental || 'Not set';

    // Fill form
    const pfName = document.getElementById('pfName');
    const pfEmail = document.getElementById('pfEmail');
    const pfAge = document.getElementById('pfAge');
    const pfGender = document.getElementById('pfGender');
    const pfGoal = document.getElementById('pfGoal');
    const pfHeight = document.getElementById('pfHeight');
    const pfWeight = document.getElementById('pfWeight');
    const saveMsg = document.getElementById('saveMsg');

    if (pfName) pfName.value = profile.name || '';
    if (pfEmail) pfEmail.value = profile.email || email || '';
    if (pfAge) pfAge.value = profile.age || '';
    if (pfGender) pfGender.value = profile.gender || 'Prefer not to say';
    if (pfGoal) pfGoal.value = profile.goal || 'General Wellness';
    if (pfHeight) pfHeight.value = profile.heightCm || '';
    if (pfWeight) pfWeight.value = profile.weightKg || '';

    const form = document.getElementById('profileForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        IHWPAuth.updateProfile({
          name: pfName.value.trim(),
          age: Number(pfAge.value || 0),
          gender: pfGender.value,
          goal: pfGoal.value,
          heightCm: pfHeight.value,
          weightKg: pfWeight.value
        });
        if (saveMsg) {
          saveMsg.textContent = 'Profile saved.';
          setTimeout(() => (saveMsg.textContent = ''), 2000);
        }
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        IHWPAuth.logout();
        window.location.href = 'index.html';
      });
    }
  });
})();


