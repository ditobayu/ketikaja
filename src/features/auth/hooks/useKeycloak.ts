import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess, authInitialized } from "../store/authSlice";
import keycloak, { initKeycloak } from "../utils/keycloak";

export const useKeycloakInit = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    initKeycloak()
      .then(() => {
        if (keycloak.authenticated && keycloak.tokenParsed) {
          dispatch(
            loginSuccess({
              token: keycloak.token!,
              user: {
                id: keycloak.tokenParsed.sub!,
                username: keycloak.tokenParsed.preferred_username!,
                email: keycloak.tokenParsed.email,
              },
            })
          );
        } else {
          dispatch(authInitialized());
        }
      })
      .catch(() => {
        dispatch(authInitialized());
      });
  }, [dispatch]);
};
