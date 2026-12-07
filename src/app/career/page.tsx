import React from "react";
import type { Metadata } from "next";
import CareerClient from "./CareerClient";

export const metadata: Metadata = {
  title: "Careers & Life at NHFIL",
  description:
    "Explore career opportunities, workplace culture, benefits, and professional development at National Housing Finance PLC.",
};

export default function CareerHubPage() {
  return <CareerClient />;
}
