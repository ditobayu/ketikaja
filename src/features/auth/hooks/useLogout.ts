import keycloak from "../utils/keycloak";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";

export const useLogout = () => {
  const dispatch = useDispatch();

  return () => {
    dispatch(logout());

    keycloak.logout({
      redirectUri: window.location.origin,
    });
  };
};
