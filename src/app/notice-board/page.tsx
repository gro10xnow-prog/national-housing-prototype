import React from "react";
import type { Metadata } from "next";
import NoticeBoardClient from "./NoticeBoardClient";

export const metadata: Metadata = {
  title: "Notice Board & Announcements",
  description:
    "Official notices, AGM announcements, dividend declarations, and corporate disclosures of National Housing Finance PLC.",
};

export default function NoticeBoardPage() {
  return <NoticeBoardClient />;
}
