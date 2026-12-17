// Anti-clickjacking fallback: GitHub Pages cannot send X-Frame-Options /
// CSP frame-ancestors, so refuse to render when loaded inside a foreign frame.
if (window.top !== window.self) {
    try {
        window.top.location = window.self.location.href;
    } catch (e) {
        document.documentElement.style.display = 'none';
    }
}
