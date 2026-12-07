import React from "react";
import type { Metadata } from "next";
import CitizenCharterClient from "@/components/tools/CitizenCharterClient";

export const metadata: Metadata = {
  title: "Citizen's Charter & Grievance Redressal (GRS) | National Housing Finance PLC",
  description:
    "Bangladesh Bank mandated Citizen's Charter, standard turnaround times (TAT), customer rights, and online Grievance Redressal System (GRS).",
};

export default function CitizenCharterPage() {
  return <CitizenCharterClient />;
}
