import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site-chrome";
import { Home } from "@/components/home";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => homeHead("Art's Automotive Service Centre | Good & Honest Auto Repair in Vancouver"),
  component: () => (
    <Layout>
      <Home />
    </Layout>
  ),
});
