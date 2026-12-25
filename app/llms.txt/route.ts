import { llmsText, plainText } from "@/lib/markdown";

export const dynamic = "force-static";

export function GET() {
  return plainText(llmsText());
}
