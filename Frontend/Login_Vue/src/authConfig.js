// Config object to be passed to Msal on creation
export const msalConfigAd = {
  auth: {
    clientId: import.meta.env.VITE_AD_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${import.meta.env.VITE_AD_TENANT_ID}`,
    redirectUri: "http://localhost:5173",
  },
  cache: {
    cacheLocation: "sessionStorage", 
    storeAuthStateInCookie: false,
  },
};

export const msalConfigB2c = {
  auth: {
    clientId: import.meta.env.VITE_B2C_CLIENT_ID,
    authority: `https://${import.meta.env.VITE_B2C_TENANT_NAME}.b2clogin.com/${import.meta.env.VITE_B2C_TENANT_NAME}.onmicrosoft.com/${import.meta.env.VITE_B2C_POLICY_NAME}`,
    knownAuthorities: [`${import.meta.env.VITE_B2C_TENANT_NAME}.b2clogin.com`],
    redirectUri: "http://localhost:5173",
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false,
  },
};

// Add here scopes for id token to be used at MSAL login/acquireToken functions.
export const loginRequestAd = {
  scopes: ["openid", "profile", import.meta.env.VITE_AD_API_SCOPE],
};

export const loginRequestB2c = {
    scopes: ["openid", "profile", import.meta.env.VITE_B2C_API_SCOPE],
};
