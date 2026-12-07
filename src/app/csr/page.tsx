import React from "react";
import type { Metadata } from "next";
import CsrClient from "./CsrClient";

export const metadata: Metadata = {
  title: "Corporate Social Responsibility (CSR)",
  description:
    "Corporate Social Responsibility initiatives, community support, education, and health programs by National Housing Finance PLC.",
};

export default function CsrPage() {
  return <CsrClient />;
}
