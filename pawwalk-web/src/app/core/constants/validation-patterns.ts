export const ValidationPattern = {
  indianMobile: /^[6-9]\d{9}$/,
  password: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
} as const;
