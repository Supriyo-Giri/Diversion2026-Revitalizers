
import ReactDOM from "react-dom/client";
import { Auth0Provider } from "@auth0/auth0-react";
import App from "./App";
import './index.css'

ReactDOM.createRoot(document.getElementById("root")).render(
  <Auth0Provider
    domain="dev-tngrb2c6b6kx14it.us.auth0.com"
    clientId="L1IZtVuw8N4JYVxziC3oobu9u7CdIExF"
    authorizationParams={{
      redirect_uri: window.location.origin,
      audience: "https://test-manager-api"
    }}
    cacheLocation="localstorage"
    useRefreshTokens={true}
  >
    <App />
  </Auth0Provider>
);