import React, { useState, useEffect } from "react";
import {
  MsalProvider,
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
  useMsal,
  useIsAuthenticated,
} from "@azure/msal-react";
import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfigAd, msalConfigB2c, loginRequestAd, loginRequestB2c } from "./authConfig";
import "./App.css";


function ProfileContent() {
  const { instance, accounts } = useMsal();
  const [accessToken, setAccessToken] = useState(null);
  const isAuthenticated = useIsAuthenticated();

  const name = accounts[0] && accounts[0].name;

  function RequestAccessToken() {
    const loginRequest = window.sessionStorage.getItem("authType") === "ad" ? loginRequestAd : loginRequestB2c;
    const request = {
        ...loginRequest,
        account: accounts[0]
    };

    // Silently acquires an access token which is then attached to a request for Microsoft Graph data
    instance.acquireTokenSilent(request).then((response) => {
        setAccessToken(response.accessToken);
        console.log(response.accessToken);
    }).catch((e) => {
        instance.acquireTokenPopup(request).then((response) => {
            setAccessToken(response.accessToken);
            console.log(response.accessToken);
        });
    });
  }

  useEffect(() => {
    if (isAuthenticated && accounts[0] && !accessToken) {
      RequestAccessToken();
    }
  }, [isAuthenticated, accounts, accessToken]);


  return (
      <>
          <h5 className="card-title">Welcome {name}</h5>
          {accessToken ? 
              <p>Access Token Acquired!</p>
              :
              <button onClick={RequestAccessToken}>Request Access Token</button>
          }
      </>
  );
};

function MainContent({ msalInstance }) {
  return (
    <div className="App">
      <MsalProvider instance={msalInstance}>
        <AuthenticatedTemplate>
          <ProfileContent />
          <button onClick={() => {
            msalInstance.logoutPopup({
              postLogoutRedirectUri: "/",
              mainWindowRedirectUri: "/",
            });
            window.sessionStorage.removeItem("authType");
          }}>
            Logout
          </button>
        </AuthenticatedTemplate>
        <UnauthenticatedTemplate>
          <p>Please sign-in.</p>
        </UnauthenticatedTemplate>
      </MsalProvider>
    </div>
  );
}

function App() {
  const [msalInstance, setMsalInstance] = useState(null);

  const handleLogin = (authType) => {
    const config = authType === "ad" ? msalConfigAd : msalConfigB2c;
    const instance = new PublicClientApplication(config);
    window.sessionStorage.setItem("authType", authType);
    
    const loginRequest = authType === "ad" ? loginRequestAd : loginRequestB2c;

    instance.loginPopup(loginRequest)
      .then(response => {
        setMsalInstance(instance);
      })
      .catch(e => {
        console.error(e);
      });
  };

  // On initial render, check if we have an active account and instantiate MSAL
  useEffect(() => {
    const authType = window.sessionStorage.getItem("authType");
    if (authType) {
      const config = authType === "ad" ? msalConfigAd : msalConfigB2c;
      const instance = new PublicClientApplication(config);
      if (instance.getAllAccounts().length > 0) {
        setMsalInstance(instance);
      }
    }
  }, []);

  if (!msalInstance) {
    return (
      <div className="App">
        <header className="App-header">
          <button onClick={() => handleLogin('ad')}>Login with AD</button>
          <button onClick={() => handleLogin('b2c')}>Login with B2C</button>
        </header>
      </div>
    );
  }

  return <MainContent msalInstance={msalInstance} />;
}


export default App;
