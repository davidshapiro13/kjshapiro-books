(() => {
  const config = window.SITE_CONFIG || {};
  document.querySelectorAll('.asset img').forEach(img => {
    const update = () => img.parentElement.classList.toggle('is-missing', !img.naturalWidth);
    img.addEventListener('load', update);
    img.addEventListener('error', update);
    if (img.complete) update();
  });
  function youtubeId(value) {
    try {
      const url = new URL(value);
      const host = url.hostname.replace(/^www\./, '');
      const id = host === 'youtu.be' ? url.pathname.slice(1) :
        ['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host) ?
          (url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1]) : '';
      return /^[\w-]{11}$/.test(id || '') ? id : null;
    } catch { return null; }
  }
  document.querySelectorAll('[data-video]').forEach(slot => {
    const id = youtubeId(config[slot.dataset.video]);
    if (!id) return;
    if (slot.querySelector('iframe')?.getAttribute('src') === `https://www.youtube-nocookie.com/embed/${id}`) return;
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${id}`;
    frame.title = slot.dataset.title;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    slot.replaceChildren(frame);
    slot.classList.add('has-video');
  });
  const facebook = document.querySelector('.facebook');
  if (facebook && config.facebookUrl) {
    try {
      const url = new URL(config.facebookUrl);
      if (url.protocol === 'https:' && /(^|\.)facebook\.com$/.test(url.hostname)) {
        const link = document.createElement('a');
        link.href = url.href;
        link.textContent = 'Follow Karen Jo on Facebook';
        facebook.replaceChildren(link);
      }
    } catch { /* Keep the placeholder for an invalid URL. */ }
  }
  document.querySelectorAll('[data-download]').forEach(slot => {
    fetch(slot.dataset.download, { method: 'HEAD' }).then(response => {
      if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) return;
      const link = document.createElement('a');
      link.className = 'download';
      link.href = slot.dataset.download;
      link.download = '';
      link.textContent = slot.dataset.label;
      slot.replaceChildren(link);
    }).catch(() => {});
  });
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const note = document.querySelector('#form-status');
  const button = form.querySelector('button');
  button.disabled = false;
  let endpoint;
  try { const url = new URL(config.contactFormEndpoint); if (url.protocol === 'https:') endpoint = url.href; } catch {}
  if (endpoint) {
    form.action = endpoint;
    form.method = 'POST';
    button.textContent = 'Send message';
    note.textContent = 'Send KJ a message using this form.';
  }
  if (endpoint && config.newsletterEnabled) form.querySelector('.updates').hidden = false;
  form.addEventListener('submit', event => {
    if (endpoint) return;
    event.preventDefault();
    const data = new FormData(form);
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')}\nEmail: ${data.get('email')}`;
    window.location.href = `mailto:${encodeURIComponent(config.contactEmail)}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Your email app was requested. Review and send the message there. If it did not open, use the email address beside this form. Nothing has been sent by this website.';
  });
})();
