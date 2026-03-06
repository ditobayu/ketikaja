import { useLogout } from "../hooks/useLogout";

export const LogoutButton = () => {
  const logout = useLogout();

  return (
    <button
      onClick={logout}
      className="rounded-md bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
    >
      Logout
    </button>
  );
};
