"use client";

import React from "react";
import { AppShell } from "@/components/layout/AppShell";
import { RankingsScreen } from "@/components/rankings/RankingsScreen";

export default function RankingsPage() {
  return (
    <AppShell showSidebar={false}>
      <div className="max-w-2xl mx-auto">
        <RankingsScreen />
      </div>
    </AppShell>
  );
}
