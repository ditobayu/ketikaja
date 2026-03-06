import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "https://auth.mrz.my.id", // Keycloak URL
  realm: "mirzaganteng",
  clientId: "access-client",
});

let initialized = false;

export const initKeycloak = async () => {
  if (initialized) return keycloak;

  await keycloak.init({
    onLoad: "login-required",
    checkLoginIframe: false,
    pkceMethod: "S256",
  });

  initialized = true;
  return keycloak;
};

export default keycloak;
