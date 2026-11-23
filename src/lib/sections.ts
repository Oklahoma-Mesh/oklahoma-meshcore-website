// Top-level site sections, in navigation order. A section's landing page is content/<id>/index.md
// if one exists, otherwise an automatic list of the section's pages.
export const sections = [
  { id: 'learn', title: 'Learn', blurb: 'What MeshCore is, how a mesh works, and answers to common questions.' },
  { id: 'join', title: 'Join', blurb: 'Pick a radio, set up a companion or a repeater, and send your first message.' },
  { id: 'get-involved', title: 'Get involved', blurb: 'Host a repeater, run an observer, or report a node you found.' },
  { id: 'about', title: 'About', blurb: 'Who we are and who our neighbours are.' },
] as const;

export const sectionIds = ['learn', 'join', 'get-involved', 'about'] as const;
export type SectionId = (typeof sectionIds)[number];
