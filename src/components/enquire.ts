export const ENQUIRE_EVENT = "bumez:enquire";
export const OPEN_WORK_EVENT = "bumez:open-work";

export function enquireAbout(subject: string) {
  window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: subject }));
}

/** Open the shared lightbox on a work, browsing within the given list of slugs. */
export function openWork(slug: string, list?: string[]) {
  window.dispatchEvent(new CustomEvent(OPEN_WORK_EVENT, { detail: { slug, list } }));
}

export const UNVEIL_EVENT = "bumez:unveil";

/** Load a work's reveal reel into the Unveilings player. */
export function unveil(slug: string) {
  window.dispatchEvent(new CustomEvent(UNVEIL_EVENT, { detail: slug }));
}
