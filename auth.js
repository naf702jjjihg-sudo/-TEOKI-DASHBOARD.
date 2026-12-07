
const SUPABASE_URL = "https://dgnhzmkzyadanjmqzeop.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_MUowAvQ7vH6PnoKmFECE1w_vgrfMgBO";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// إنشاء حساب
async function createAccount(email, password, name) {
  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: name
      }
    }
  });

  if (error) throw error;

  if (!data.session) {
    return {
      success: true,
      message: "تم إنشاء الحساب. قد يتطلب تأكيد البريد حسب إعدادات Supabase."
    };
  }

  return { success: true };
}

// تسجيل الدخول
async function loginAccount(email, password) {
  const { data, error } =
    await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

  if (error) throw error;

  return data;
}

// تسجيل الدخول عبر Discord
async function loginDiscord() {
  const { error } =
    await supabaseClient.auth.signInWithOAuth({
      provider: "discord",
      options: {
        redirectTo: window.location.origin +
          window.location.pathname.replace(/[^/]*$/, "") +
          "dashboard.html"
      }
    });

  if (error) throw error;
}

// تسجيل الخروج
async function logoutAccount() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) throw error;

  window.location.href = "index.html";
}

// التحقق من الجلسة
async function getCurrentUser() {
  const { data, error } =
    await supabaseClient.auth.getUser();

  if (error) return null;

  return data.user;
}
