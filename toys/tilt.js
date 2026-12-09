// Shared helper: asks for motion permission on iPhone (needs a tap), then wires up tilt and motion events.
function setupTilt(o) {
  const perm = document.getElementById('perm'), btn = document.getElementById('enable');
  let got = false;
  function attach() {
    addEventListener('deviceorientation', e => { if (e.gamma == null) return; got = true; o.onOrient && o.onOrient(e); });
    addEventListener('devicemotion', e => { o.onMotion && o.onMotion(e); });
    setTimeout(() => { if (!got && o.onAuto) o.onAuto(); }, 1500);
  }
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function' && perm && btn) {
    perm.classList.remove('hidden');
    btn.addEventListener('click', async () => {
      try {
        const r = await DeviceOrientationEvent.requestPermission();
        if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') { try { await DeviceMotionEvent.requestPermission(); } catch (e) {} }
        if (r === 'granted') attach(); else o.onAuto && o.onAuto();
      } catch (e) { o.onAuto && o.onAuto(); }
      perm.classList.add('hidden');
    });
  } else attach();
}
