import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export async function loginUser(
  router: AppRouterInstance,
  setError: (msg: string) => void
): Promise<void> {
  try {
    const response = await fetch("https://randomuser.me/api/?results=1&nat=us");

    if (!response.ok) {
      throw new Error("خطا در دریافت اطلاعات کاربر");
    }

    const data = await response.json();
    const user = data.results[0];

    // ذخیره کاربر در localStorage
    localStorage.setItem("user", JSON.stringify(user));

    // ریدایرکت به داشبورد
    router.push("/dashboard");
  } catch (error) {
    console.error("Login error:", error);
    setError("خطا در ورود. لطفاً دوباره تلاش کنید.");
  }
}
