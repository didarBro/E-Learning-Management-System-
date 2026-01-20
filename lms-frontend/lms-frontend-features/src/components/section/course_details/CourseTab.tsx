import { useRef, useEffect, ReactNode } from "react";
import { FileText, User, Star } from "lucide-react";

type TabItem = {
  id: string;
  label: string;
  icon?: ReactNode;
};

export default function CourseTabs({
  setActiveTab,
  activeTab,
  Tabs,
}: {
  setActiveTab: (id: string) => void;
  activeTab: string;
  Tabs: TabItem[]
}) {
  const underlineRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

 

  useEffect(() => {
    const currentTab = tabRefs.current[activeTab];
    const underline = underlineRef.current;

    if (currentTab && underline) {
      underline.style.width = `${currentTab.offsetWidth}px`;
      underline.style.left = `${currentTab.offsetLeft}px`;
    }
  }, [activeTab]);

  return (
    <div className="border-b max-w-4xl border-gray-200">
      {/* PARENT MUST BE RELATIVE */}
      <div className="relative px-4">
        {/* Tabs */}
        <div className="flex items-center gap-10 py-3 text-gray-600 relative">
          {Tabs?.map((tab) => (
            <button
              key={tab.id}
              ref={(el) => (tabRefs.current[tab.id] = el)}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center cursor-pointer gap-2 pb-2 transition-all 
                ${
                  activeTab === tab.id
                    ? "text-teal-700 font-medium"
                    : "text-gray-500"
                }
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}

          {/* Underline MUST be inside same relative container */}
          <div
            ref={underlineRef}
            className="absolute bottom-0 h-[2px] bg-teal-700 transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
}
