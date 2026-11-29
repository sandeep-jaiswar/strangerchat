"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Button } from "@funstranger/ui/components/button";
import { UserMenu } from "./user-menu";

export function HeaderAuth() {
  const { data: session } = useSession();
  return (
    <div className="flex w-16 justify-end">
      {session?.user ? (
        <UserMenu user={session.user} />
      ) : (
        <Button asChild size="sm" variant="ghost">
          <Link href="/login">Sign in</Link>
        </Button>
      )}
    </div>
  );
}
