"use client";

import {
  CalendarDays,
  ChevronDown,
  CirclePlus,
  ClipboardList,
  HeartHandshake,
  LogIn,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";


export default function Navbar() {
  const {data: session} = authClient.useSession();
  const user = session?.user;
  // console.log("User in Navbar:", user);
  const handleLogout = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      console.error("Error signing out:", error);
      toast.add({
        type: "error",
        description: "Error signing out: " + error.message,
      });
    } else {
      toast.add({
        type: "success",
        description: "Sign out successful!",
      });
      window.location.href = "/"; // Redirect to home page after logout
    }
  };

  return (
    <header className="bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-[66px] max-w-[1000px] items-center justify-between gap-5 px-5 sm:px-0"
      >
        <Link
          aria-label="Bondhon Dhaka home"
          className="inline-flex shrink-0 items-center gap-2"
          href="/"
        >
          <span className="flex h-6.75 w-6.75 items-center justify-center rounded-lg bg-emerald-700 text-white">
            <HeartHandshake aria-hidden="true" size={17} />
          </span>
          <span className="text-[16px] leading-none font-extrabold tracking-tight text-slate-900">
            Bondhon<span className="text-emerald-500">Dhaka</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 text-[10px] font-semibold sm:flex">
          <Link
            className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800"
            href={"/"}
          >
            Home
          </Link>
          <Link
            className="rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100"
            href={`/events`}
          >
            Upcoming Events
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-3 text-[10px] font-semibold">
          {user ? <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  aria-label="Open account menu"
                  className="h-9 gap-1.5 rounded-full border border-emerald-200 bg-white px-1.5 hover:bg-emerald-50"
                  variant="ghost"
                >
                  <Avatar className="size-7">
                    <AvatarImage
                      alt={user.name || "User profile"}
                      referrerPolicy="no-referrer"
                      src={user.image || undefined}
                    />
                    <AvatarFallback className="bg-emerald-50 text-xs font-semibold text-emerald-800">
                      {user.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <ChevronDown aria-hidden="true" className="text-slate-500" size={14} />
                </Button>
              }
            />
            <DropdownMenuContent
              align="start"
              className="w-48 rounded-2xl border border-slate-200 bg-white p-0 shadow-xl"
              sideOffset={10}
            >
              <div className="px-3.5 py-3">
                <p className="truncate text-xs font-semibold text-slate-900">
                  {user.name || "User"}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {user.email}
                </p>
              </div>
              <DropdownMenuSeparator className="my-0" />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  className="gap-2 px-3 py-2 text-xs text-slate-700"
                  render={<Link href="/create-event" />}
                >
                  <CirclePlus aria-hidden="true" className="text-emerald-700" size={14} />
                  Create Event
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="gap-2 px-3 py-2 text-xs text-slate-700"
                  render={<Link href="/manage-event" />}
                >
                  <ClipboardList aria-hidden="true" className="text-emerald-700" size={14} />
                  Manage Events
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="gap-2 px-3 py-2 text-xs text-slate-700"
                  render={<Link href="/my-events" />}
                >
                  <CalendarDays aria-hidden="true" className="text-emerald-700" size={14} />
                  Joined Events
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu> : null}
          {user ? (
            <Button
              className="h-9 gap-2 rounded-lg border-rose-200 bg-white px-3 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
              onClick={handleLogout}
              variant="outline"
            >
              <LogOut aria-hidden="true" size={14} />
              Logout
            </Button>
          ) : (
          <Link
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-3.5 py-2 text-white shadow-sm transition hover:bg-emerald-900"
            href={`/sign-in`}
          >
            <LogIn aria-hidden="true" size={13} />
            Login
          </Link>
          )}

        </div>
      </nav>
    </header>
  );
}
