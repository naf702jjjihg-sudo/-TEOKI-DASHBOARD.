
const SUPABASE_URL = "https://dgnhzmkzyadanjmqzeop.supabase.co";
const SUPABASE_KEY = "sb_publishable_MUowAvQ7vH6PnoKmFECE1w_vgrfMgBO";

if (!window.supabase) {
  throw new Error("Supabase library was not loaded.");
}

const teoki = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const DISCORD_TOKEN_KEY = "teoki_discord_provider_token";

teoki.auth.onAuthStateChange((event, session) => {
  if (session?.provider_token) {
    sessionStorage.setItem(
      DISCORD_TOKEN_KEY,
      session.provider_token
    );
  }

  if (event === "SIGNED_OUT") {
    sessionStorage.removeItem(DISCORD_TOKEN_KEY);
  }
});

function dashboardUrl() {
  return new URL("dashboard.html", window.location.href).href;
}

async function createAccount(name, email, password) {
  return await teoki.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: name
      },
      emailRedirectTo: dashboardUrl()
    }
  });
}

async function loginAccount(email, password) {
  return await teoki.auth.signInWithPassword({
    email,
    password
  });
}

async function loginDiscord() {
  return await teoki.auth.signInWithOAuth({
    provider: "discord",
    options: {
      redirectTo: dashboardUrl(),
      scopes: "identify email guilds"
    }
  });
}

async function logoutAccount() {
  sessionStorage.removeItem(DISCORD_TOKEN_KEY);
  return await teoki.auth.signOut();
}

async function getCurrentUser() {
  const { data, error } = await teoki.auth.getUser();

  if (error) {
    throw error;
  }

  return data.user;
}

function getDiscordProviderToken() {
  return sessionStorage.getItem(DISCORD_TOKEN_KEY);
}

window.teokiAuth = {
  client: teoki,
  createAccount,
  loginAccount,
  loginDiscord,
  logoutAccount,
  getCurrentUser,
  getDiscordProviderToken,
  dashboardUrl
};
