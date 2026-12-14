// Flip this to false and the "for spies" section stops being rendered at all.
// It is not hidden with CSS and it leaves nothing behind: the component is
// never called, no markup ships, no script ships. Deleting the component
// directory and this file removes the feature without a trace.
export const SPIES_ENABLED = true;

// Where the CV lives. Replace public/cv.pdf to swap it; nothing else changes.
export const CV_PATH = "/cv.pdf";
