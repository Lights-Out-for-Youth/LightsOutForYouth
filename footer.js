(() => {
  if (document.getElementById('site-footer')) return;

  const logoUrl = new URL('LOFYLogoOfficial.png', document.currentScript.src);
  const template = document.createElement('template');
  template.innerHTML = `
<footer id="site-footer" class="site-footer">
	<div class="footer-col footer-brand">
		<img src="${logoUrl}" alt="LOFY logo" class="footer-logo" />
		<p class="footer-brand-text">Lights Out<br />for Youth</p>
	</div>

	<div class="footer-col footer-contact">
		<h3 class="footer-title">Contact us</h3>
		<p class="footer-text">Questions? Concerns?</p>
		<a href="mailto:contact@lightsoutforyouth.org" class="footer-email-link">contact@lightsoutforyouth.org</a>
		<div class="footer-social-links">
			<a href="https://www.linkedin.com/company/lights-out-for-youth/home/" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="LinkedIn">
				<svg viewBox="0 0 24 24" class="footer-social-icon" fill="currentColor" aria-hidden="true">
					<path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.07-.02-2.45-1.49-2.45-1.5 0-1.73 1.17-1.73 2.38v4.57h-3v-9h2.88v1.23h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.59v4.74z"/>
				</svg>
			</a>
			<a href="https://www.instagram.com/lightsoutforyouth/" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Lights Out for Youth on Instagram">
				<svg viewBox="0 0 24 24" class="footer-social-icon" fill="none" aria-hidden="true">
					<rect x="1.5" y="1.5" width="21" height="21" rx="5.5" stroke="currentColor" stroke-width="2.5" />
					<circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="2.5" />
					<circle cx="18" cy="6" r="1.35" fill="currentColor" />
				</svg>
			</a>
			<a href="https://discord.gg/Bh2WY2st79" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Join Lights Out for Youth on Discord">
				<svg viewBox="0 0 24 24" class="footer-social-icon" fill="currentColor" aria-hidden="true">
					<path fill-rule="evenodd" d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52c-.21.38-.44.88-.61 1.28a18.2 18.2 0 0 0-5.64 0c-.17-.4-.41-.9-.62-1.28a19.7 19.7 0 0 0-4.89 1.53C.58 8.95-.26 13.41.16 17.81a19.9 19.9 0 0 0 6 3.02c.48-.65.91-1.35 1.28-2.08-.7-.26-1.36-.58-2-.95l.49-.38a14.2 14.2 0 0 0 12.14 0l.49.38c-.64.37-1.31.69-2 .95.37.73.8 1.43 1.28 2.08a19.9 19.9 0 0 0 6-3.02c.49-5.1-.84-9.52-3.52-13.44ZM8.02 15.11c-1.18 0-2.14-1.07-2.14-2.37s.94-2.37 2.14-2.37 2.15 1.07 2.14 2.37c0 1.3-.95 2.37-2.14 2.37Zm7.96 0c-1.18 0-2.14-1.07-2.14-2.37s.94-2.37 2.14-2.37 2.15 1.07 2.14 2.37c0 1.3-.94 2.37-2.14 2.37Z" />
				</svg>
			</a>
		</div>
	</div>
</footer>
  `;
  document.body.append(template.content);
})();
