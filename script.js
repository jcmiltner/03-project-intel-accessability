// Detect language changes (like Google Translate) and switch RTL/LTR.
// Beginner-friendly: keep the logic simple and readable.

// Common RTL languages (use language codes only, like "ar" or "he").
const rtlLanguages = ["ar", "he", "fa", "ur", "ps", "sd", "dv", "ku", "yi"];

// Get the <html> element once so we can update its direction.
const root = document.documentElement;

// Find the Bootstrap CSS link so we can swap RTL/LTR files.
const bootstrapLink = document.getElementById("bootstrap-css");

// Return true if the current language should be RTL.
function isRtlLanguage(lang) {
  if (!lang) {
    return false;
  }

  // Use the base language ("ar" from "ar-EG").
  const baseLang = lang.toLowerCase().split("-")[0];
  return rtlLanguages.includes(baseLang);
}

// Apply direction + swap Bootstrap CSS if needed.
function applyDirection() {
  const currentLang = root.getAttribute("lang") || "";
  const shouldBeRtl = isRtlLanguage(currentLang);

  root.setAttribute("dir", shouldBeRtl ? "rtl" : "ltr");

  if (bootstrapLink) {
    const ltrHref = bootstrapLink.getAttribute("data-ltr");
    const rtlHref = bootstrapLink.getAttribute("data-rtl");
    bootstrapLink.setAttribute("href", shouldBeRtl ? rtlHref : ltrHref);
  }
}

// Run once on page load.
applyDirection();

// Watch for changes to the "lang" attribute (Google Translate often changes it).
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.type === "attributes" && mutation.attributeName === "lang") {
      applyDirection();
    }
  }
});

observer.observe(root, { attributes: true });
