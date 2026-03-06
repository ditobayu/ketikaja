// features/auth/components/AuthInitializer.tsx
import { useKeycloakInit } from "../hooks/useKeycloak";

export const AuthInitializer = () => {
  useKeycloakInit();
  return null;
};
