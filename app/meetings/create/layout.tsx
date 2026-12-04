import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create New Meeting",
  description: "Plan a new sacrament meeting agenda.",
};

export default function CreateMeetingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
