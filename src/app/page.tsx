import { Button } from "@/components/ui/button";
import { SignUpButton, SignedIn, SignedOut, SignOutButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>

      <SignedOut>
      <SignUpButton mode="modal"/>
      </SignedOut>

      <SignedIn>
        <SignOutButton></SignOutButton>
      </SignedIn>

       </div>

  );
}
