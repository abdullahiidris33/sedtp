export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch (error) {
    return null;
  }
}

export function getRoleName() {
  const user = getStoredUser();

  if (!user) return "";

  // Case 1: backend sends role_name
  if (typeof user.role_name === "string") {
    return user.role_name.toLowerCase();
  }

  // Case 2: backend sends role as string
  if (typeof user.role === "string") {
    return user.role.toLowerCase();
  }

  // Case 3: backend sends role as object
  if (user.role && typeof user.role.name === "string") {
    return user.role.name.toLowerCase();
  }

  return "";
}

export const isGovernor = () => getRoleName() === "governor";
export const isChairman = () => getRoleName() === "chairman";
export const isSecretary = () => getRoleName() === "secretary";
export const isSSO = () => getRoleName() === "sso";
export const isPrincipal = () => getRoleName() === "principal";
export const isTeacher = () => getRoleName() === "teacher";
