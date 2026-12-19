import { PortfolioShell } from "@/components/PortfolioShell";

// Server-rendered root route delegating interactive state to PortfolioShell.
export default function HomePage() {
  return <PortfolioShell />;
}
