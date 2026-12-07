import React from "react";
import type { Metadata } from "next";
import AmlPolicyClient from "./AmlPolicyClient";

export const metadata: Metadata = {
  title: "AML & CFT Compliance Policy",
  description:
    "Anti-Money Laundering (AML) and Combating the Financing of Terrorism (CFT) framework of National Housing Finance PLC.",
};

export default function AmlPolicyPage() {
  return <AmlPolicyClient />;
}
