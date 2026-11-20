function validatePassword(pw: string): string | null {
  if (pw.length < 12)
    return "Das Passwort muss mindestens 12 Zeichen lang sein.";
  if (new TextEncoder().encode(pw).length > 72)
    return "Das Passwort ist zu lang (maximal 72 Zeichen).";
  if (!/[A-Z]/.test(pw))
    return "Das Passwort muss mindestens einen Großbuchstaben enthalten.";
  if (!/[a-z]/.test(pw))
    return "Das Passwort muss mindestens einen Kleinbuchstaben enthalten.";
  if (!/[0-9]/.test(pw))
    return "Das Passwort muss mindestens eine Zahl enthalten.";
  if (!/[!@#$%^&*(),.?":{}|<>_\-+=~]/.test(pw))
    return "Das Passwort muss mindestens ein Sonderzeichen enthalten.";
  return null;
}

export { validatePassword };
