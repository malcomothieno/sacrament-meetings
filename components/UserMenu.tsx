import { auth, signOut } from "@/auth";
import Link from "next/link";

export default async function UserMenu() {
  const session = await auth();

  if (!session) {
    return (
      <Link
        href="/login"
        className="rounded border border-white/40 px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/20"
      >
        Sign In
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-white/90 hidden sm:inline">
        Signed in as <strong className="text-white">{session.user?.name || "Bishopric"}</strong>
      </span>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <button
          type="submit"
          className="rounded bg-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/30"
        >
          Sign Out
        </button>
      </form>
    </div>
  );
}
