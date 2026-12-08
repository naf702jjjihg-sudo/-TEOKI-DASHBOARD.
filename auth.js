
const SUPABASE_URL = "https://dgnhzmkzyadanjmqzeop.supabase.co";
const SUPABASE_KEY = "sb_publishable_MUowAvQ7vH6PnoKmFECE1w_vgrfMgBO";

if (!window.supabase) {
  throw new Error("Supabase library was not loaded.");
}

if (SUPABASE_KEY.includes("ضع_مفتاح")) {
  throw new Error("ضع مفتاح Supabase Publishable في auth.js");
}

const teoki = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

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
      redirectTo: dashboardUrl()
    }
  });
}

async function logoutAccount() {
  return await teoki.auth.signOut();
}

async function getCurrentUser() {
  const { data, error } = await teoki.auth.getUser();

  if (error) {
    throw error;
  }

  return data.user;
}

window.teokiAuth = {
  client: teoki,
  createAccount,
  loginAccount,
  loginDiscord,
  logoutAccount,
  getCurrentUser,
  dashboardUrl
};
