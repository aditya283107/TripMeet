export const requireAuth = (user: any, router: any) => {
  if (!user) {
    alert("Please login first 🔒");
    router.push("/login");
    return false;
  }
  return true;
};