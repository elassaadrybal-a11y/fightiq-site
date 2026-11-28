import type { Metadata } from "next";
import MobileHeader from "../components/mobile/MobileHeader";
import AppView from "./AppView";
import { site } from "../site";

export const metadata: Metadata = {
  title: `The App | ${site.name}`,
};

export default function TheAppPage() {
  return (
    <>
      <MobileHeader />
      <main>
        <AppView />
      </main>
    </>
  );
}
