import type { TabDefinition, TabId } from "../types";

type BottomNavProps = {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  tabs: TabDefinition[];
};

export function BottomNav({ activeTab, onTabChange, tabs }: BottomNavProps) {
  return (
    <nav aria-label="Primary" className="bottom-nav">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const selected = activeTab === tab.id;

        return (
          <button
            aria-label={tab.label}
            aria-current={selected ? "page" : undefined}
            id={`astral-tab-${tab.id}`}
            className={selected ? "bottom-nav__item is-active" : "bottom-nav__item"}
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            type="button"
            title={tab.label}
          >
            <Icon aria-hidden="true" size={22} strokeWidth={1.9} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
