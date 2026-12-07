// Article covers are uploaded at full camera size (some are over 3 MB). Cloudinary can resize and
// compress on the fly, so ask it for the size that is actually shown. Other hosts are left alone.
const MARK = '/image/upload/';

export function sized(url, width) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes(MARK)) return url;
  return url.replace(MARK, `${MARK}f_auto,q_auto,c_limit,w_${width}/`);
}

export function srcSet(url, widths = [600, 900, 1400]) {
  if (!url || !url.includes('res.cloudinary.com')) return undefined;
  return widths.map((w) => `${sized(url, w)} ${w}w`).join(', ');
}
