// Test-site copy: mirror the Nextcloud page's own title and icon on the tab,
// so the browser tab reads like a normal Nextcloud ("Files - Nextcloud").
const iconLink = document.querySelector('link[rel="icon"]');

function innerDocument() {
  try {
    const outer = document.getElementById("site-frame")?.contentDocument;
    return outer?.getElementById("remote-frame")?.contentDocument || null;
  } catch {
    return null;
  }
}

setInterval(() => {
  const doc = innerDocument();
  if (!doc) {
    return;
  }
  if (doc.title && doc.title !== document.title) {
    document.title = doc.title;
  }
  const icon = doc.querySelector('link[rel~="icon"]');
  if (icon?.href && iconLink && iconLink.href !== icon.href) {
    iconLink.href = icon.href;
  }
}, 1000);
