// GitHub Pages serves the site from a subfolder, which plain <img> and <video> tags don't know about.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** The address of a file in public/asset. */
export const asset = (file) => `${BASE_PATH}/asset/${file}`;
