import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8081", // Keycloak'un çalıştığı adres
  realm: "inventory-realm",     // Oluşturduğun Realm adı
  clientId: "inventory-frontend", // Oluşturduğun Client ID
});

export default keycloak;