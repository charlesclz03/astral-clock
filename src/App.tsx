import { CalendarDays, Clock3, Hash, ScanLine, UserCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BottomNav } from "./components/BottomNav";
import { OnboardingFlow } from "./components/OnboardingFlow";
import { DecodePage } from "./pages/DecodePage";
import { NumbersPage } from "./pages/NumbersPage";
import { ProfilePage } from "./pages/ProfilePage";
import { TodayPage } from "./pages/TodayPage";
import {
  clearStoredProfile,
  loadStoredProfile,
  saveStoredProfile
} from "./lib/profileStorage";
import { clearFeedbackDrafts } from "./lib/betaFeedback";
import { clearReflections } from "./lib/localReflection";
import { resolveTheme } from "./lib/theme";
import type { TabDefinition, TabId, UserProfile } from "./types";

const tabs: TabDefinition[] = [
  { id: "today", label: "Today", icon: Clock3 },
  { id: "decode", label: "Decode", icon: ScanLine },
  { id: "numbers", label: "Numbers", icon: Hash },
  { id: "profile", label: "Profile", icon: UserCircle }
];

export function App() {
  const [profile, setProfile] = useState<UserProfile | null>(() =>
    loadStoredProfile()
  );
  const [activeTab, setActiveTab] = useState<TabId>("today");
  const [now, setNow] = useState(() => new Date());

  const themePreference = profile?.themePreference ?? "auto";
  const resolvedTheme = useMemo(
    () => resolveTheme(themePreference, now),
    [now, themePreference]
  );

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.dataset.themePreference = themePreference;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", resolvedTheme === "dark" ? "#050814" : "#F7F2EA");
  }, [resolvedTheme, themePreference]);

  const handleSaveProfile = (nextProfile: UserProfile) => {
    const savedProfile = saveStoredProfile(nextProfile);
    setProfile(savedProfile);
    setActiveTab("today");
  };

  const handleUpdateProfile = (nextProfile: UserProfile) => {
    const savedProfile = saveStoredProfile(nextProfile);
    setProfile(savedProfile);
  };

  const handleResetProfile = () => {
    clearStoredProfile();
    clearFeedbackDrafts();
    clearReflections();
    setProfile(null);
    setActiveTab("today");
  };

  if (!profile) {
    return (
      <main className="app app--onboarding">
        <OnboardingFlow onComplete={handleSaveProfile} />
      </main>
    );
  }

  return (
    <main className="app">
      <header className="app-header" aria-label="Astral Clock">
        <div>
          <p className="app-kicker">Astral Clock</p>
          <h1>{tabs.find((tab) => tab.id === activeTab)?.label}</h1>
        </div>
        <CalendarDays aria-hidden="true" className="header-icon" size={24} />
      </header>

      <section className="tab-panel" aria-live="polite">
        {activeTab === "today" ? (
          <TodayPage now={now} profile={profile} />
        ) : null}
        {activeTab === "decode" ? <DecodePage /> : null}
        {activeTab === "numbers" ? (
          <NumbersPage now={now} profile={profile} />
        ) : null}
        {activeTab === "profile" ? (
          <ProfilePage
            profile={profile}
            onResetProfile={handleResetProfile}
            onUpdateProfile={handleUpdateProfile}
          />
        ) : null}
      </section>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} tabs={tabs} />
    </main>
  );
}
