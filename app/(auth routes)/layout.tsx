"use client";
import React from "react";
import { useEffect, useState, startTransition } from 'react';
import { useRouter } from 'next/navigation';




const SignUpLayout = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    router.refresh();
    startTransition(() => {
      setLoading(false);
    });
  }, [router]);
 
  return (
      <>{loading ? <div>Loading...</div> : children}</>
  );
};

export default SignUpLayout;