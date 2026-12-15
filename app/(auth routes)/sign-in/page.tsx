"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login, RegisterRequest } from "@/lib/api/clientApi";
import { ApiError } from "@/app/api/api";
import { useAuthStore } from "@/lib/store/authStore";
import css from "./SignInPage.module.css";

const SignInPage = () => {
    const [error, setError] = useState("");
    const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const clearIsAuthenticated = useAuthStore((state) => state.clearIsAuthenticated);
    const handleSubmit = async (formData: FormData) => {
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;
          if (typeof email !== "string" || typeof password !== "string") {
  throw new Error("Invalid form fields");
        }
         
    
     
        try {
        const payload: RegisterRequest = {
            email: email.trim(),
            password,
        };
      
        const user = await login(payload);
          if (user) {
            clearIsAuthenticated();
            setUser(user);
            router.push("/profile");
        } else {
            setError("Login failed. Please try again.");
        }
    } catch (error) {
        setError((error as ApiError).response?.data?.error ?? (error as ApiError).message ?? 'Oops... some error occurred. Please try again.');
    }
};
    return (<main className={css.mainContent}>
 <form action={handleSubmit} className={css.form}>
    <h1 className={css.formTitle}>Sign in</h1>

    <div className={css.formGroup}>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" name="email" className={css.input} required />
    </div>

    <div className={css.formGroup}>
      <label htmlFor="password">Password</label>
      <input id="password" type="password" name="password" className={css.input} required />
    </div>

    <div className={css.actions}>
      <button type="submit" className={css.submitButton}>
        Log in
      </button>
    </div>

    <p className={css.error}>{error}</p>
  </form>
</main>

   )
};

export default SignInPage;