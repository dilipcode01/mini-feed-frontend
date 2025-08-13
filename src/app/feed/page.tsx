"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/api";
import { Feed } from "@/components/feed";
import { Header, Container } from "@/components/layout";
import { Loading } from "@/components/common";

export default function FeedPage() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return (
      <>
        <Header />
        <Container>
          <Loading text="Checking session..." />
        </Container>
      </>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <Header />
        <Container>
          <Loading text="Redirecting to login..." />
        </Container>
      </>
    );
  }

  return (
    <>
      <Header user={user} onLogout={logout} />
      <Container>
        <main style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
          <Feed />
        </main>
      </Container>
    </>
  );
}
