export const SET_USER = "set_user";
export const SET_THEME = "set_theme";
export const SET_ROLE = "set_role";
export const SET_LANGUAGE = "set_language";

export function setUser(User) {
  return {
    type: "set_user",
    user: User,
  };
}
export function setLanguage(language) {
  return {
    type: "set_language",
    language: language,
  };
}
export function setTheme(theme) {
  return {
    type: "set_theme",
    theme: theme,
  };
}
export function setRole(role) {
  
  return {
    type: "set_role",
    roles: role,
  };
}