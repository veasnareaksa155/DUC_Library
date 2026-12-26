/**
 * Triggers Google OAuth 2.0 popup via Google Identity Services (GIS)
 * and resolves with an OAuth access token.
 */
export async function requestGoogleAccessToken() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  if (!clientId) {
    throw new Error('Google Client ID is not configured. Please set VITE_GOOGLE_CLIENT_ID in frontend/.env.');
  }

  // Wait briefly for GIS script if it is still loading
  if (!window.google?.accounts?.oauth2) {
    await new Promise((resolve) => {
      let attempts = 0;
      const timer = setInterval(() => {
        attempts += 1;
        if (window.google?.accounts?.oauth2 || attempts >= 20) {
          clearInterval(timer);
          resolve();
        }
      }, 150);
    });
  }

  if (!window.google?.accounts?.oauth2) {
    throw new Error('Google Sign-In failed to load. Please check your internet connection and try again.');
  }

  return new Promise((resolve, reject) => {
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'openid email profile',
      callback: (response) => {
        if (response.error) {
          reject(new Error(response.error_description || 'Google authentication was cancelled.'));
          return;
        }
        if (!response.access_token) {
          reject(new Error('No access token returned from Google.'));
          return;
        }
        resolve(response.access_token);
      },
      error_callback: (err) => {
        reject(new Error(err?.message || 'Google popup was closed or blocked.'));
      }
    });

    tokenClient.requestAccessToken({ prompt: 'select_account' });
  });
}
