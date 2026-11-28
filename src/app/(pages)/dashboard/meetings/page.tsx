"use client";

import Cookies from "js-cookie";

import AddMeeting from "@/features/meetings/components/AddMeeting";
import MeetingsGrid from "@/features/meetings/components/MeetingsGrid";
import MonthMeeting from "@/features/meetings/components/MonthMeeting";

const roles: string[] = JSON.parse(Cookies.get("roles") || "[]");

export default function Page() {
  const isAdmin = roles.includes("Administrator");

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-3xl">Meetings</h1>

        {isAdmin && <AddMeeting />}
      </div>

      <MonthMeeting />

      <MeetingsGrid />
    </div>
  );
}