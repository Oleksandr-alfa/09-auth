"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

import { updateMe } from "@/lib/api/clientApi";
import { useState, useRef, useEffect } from 'react';
import { SyntheticEvent } from "react";

import Image from "next/image";
import css from './EditProfilePage.module.css'

const ProfileEditPage = () => {
    const router = useRouter();
    const user = useAuthStore((state) => state.user);
    const setUser = useAuthStore((state) => state.setUser);
    

    const [draftUsername, setDraftUsername] = useState(user?.username);
   
    const inputRef = useRef<HTMLInputElement>(null);
   
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
    const username = draftUsername ?? user?.username ?? "";
    useEffect(() => {
            inputRef.current?.focus();
        }, []);

  
  

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();
      const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setErrorMessage("Username cannot be empty.");
      inputRef.current?.focus();
      return;
    }
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const updatedUser = await updateMe({ username: trimmedUsername });
      setUser(updatedUser);
      router.push("/profile");
      router.refresh();
    } catch {
      setErrorMessage("We were unable to update your profile. Please check your information and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
    
  
    return (<main className={css.mainContent}>
        <div className={css.profileCard}>
            <h1 className={css.formTitle}>Edit Profile</h1>

            <Image src="https://ac.goit.global/fullstack/react/default-avatar.jpg"
                alt="User Avatar"
                width={120}
                height={120}
                className={css.avatar}
            />

            <form className={css.profileInfo} onSubmit={handleSubmit}>
                <div className={css.usernameWrapper}>
                    <label htmlFor="username">Username:</label>
                    <input id="username"
                        type="text"
                        name="username"
                        className={css.input}
                        ref={inputRef}
                       onChange={(e) => setDraftUsername(e.target.value)}
                        value={username}
                    />
                </div>

              <p>Email: {user?.email ?? ""}</p>

          {errorMessage && <p className={css.error}>{errorMessage}</p>}

                <div className={css.actions}>
                    <button type="submit" className={css.saveButton} disabled={isSubmitting}>
                       {isSubmitting ? "Saving..." : "Save"}
                    </button>
                    <button onClick={()=>router.push('/profile')}type="button" className={css.cancelButton} disabled={isSubmitting}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </main>)
}

export default ProfileEditPage;