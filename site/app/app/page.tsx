import { RelationshipApp } from "@/components/RelationshipApp";
import { chatGPTSignOutPath } from "@/app/chatgpt-auth";

export default function AppPage() {
  return <RelationshipApp logoutPath={chatGPTSignOutPath("/")} />;
}
