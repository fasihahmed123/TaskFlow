"use client";

import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export default function Navbar() {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-8">

      <div className="relative w-80">
        <Search
          className="absolute left-3 top-3 text-gray-400"
          size={18}
        />

        <Input
          placeholder="Search..."
          className="pl-10"
        />
      </div>

      <div className="flex items-center gap-5">

        <Bell />

        <Avatar>
          <AvatarFallback>
            FA
          </AvatarFallback>
        </Avatar>

      </div>

    </header>
  );
}