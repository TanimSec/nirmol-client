import { ChatAssistant } from "@/components/chat/chat-assistant";
import { RoleLayout } from "@/components/dashboard/role-layout";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RoleLayout role="CUSTOMER">{children}</RoleLayout>
      <ChatAssistant />
    </>
  );
}
