"use client";

import css from "./SignUpPage.module.css";
import { register, RegisterRequest } from "@/lib/api/clientApi";
import {useAuthStore} from "@/lib/store/authStore";
import { useRouter } from "next/navigation";
import { useState } from "react";
import  {ApiError} from "@/app/api/api";







const SignUpPage = () => {
     const [error, setError] = useState("");
    const router = useRouter();
    const setUser = useAuthStore((state) => state.setUser);
    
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

        const user = await register(payload);
        if (user) {
            setUser(user);
            router.push("/profile");
        }else {
            setError("Registration failed. Please try again.");
        }
        // Redirect or show success message
    } catch (error) {
      setError((error as ApiError).response?.data?.error ?? (error as ApiError).message ?? 'Oops... some error occurred. Please try again.');
    }
};

    return (
        <main className={css.mainContent}>
           
            <form action={handleSubmit} className={css.form}>
                 <h1 className={css.formTitle}>Sign up</h1>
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
                        Register
                    </button>
                </div>

                <p className={css.error}>{error}</p>
            </form>
        </main>)
}

export default SignUpPage;