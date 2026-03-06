import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import type { JSX } from "react";

export const AuthGuard = ({ children }: { children: JSX.Element }) => {
  const { initialized, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );

  // ⏳ TUNGGU auth siap
  if (!initialized) {
    return (
      <div className="flex h-screen items-center justify-center">
        Checking session...
      </div>
    );
  }

  // 🔒 SUDAH SIAP, TAPI TIDAK LOGIN
  if (!isAuthenticated) {
    return <div>Redirecting to login...</div>;
  }

  return children;
};
