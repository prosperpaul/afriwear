// Site-wide settings used across pages.

export const contactEmail = 'amakapaul4cbn@gmail.com';

export const mailto = (subject: string, body = '') =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ''
  }`;
