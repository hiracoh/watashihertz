export const workEmail = 'takuyo.hiracoh@gmail.com';

export function workInquiry(subject) {
  return `mailto:${workEmail}?subject=${encodeURIComponent(subject)}`;
}
