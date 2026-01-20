'use client';
import React, { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Check,
  Search,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  LucideIcon,
} from "lucide-react";

// Type for each dropdown option
interface Option {
  id: number;
  label: string;
  subtitle: string;
  icon: LucideIcon; // type for lucide icon components
  color: string;
}

const CustomDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState<Option | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const options: Option[] = [
    { id: 1, label: "John Doe", subtitle: "john@example.com", icon: User, color: "bg-blue-500" },
    { id: 2, label: "Jane Smith", subtitle: "jane@example.com", icon: Mail, color: "bg-purple-500" },
    { id: 3, label: "Contact Support", subtitle: "+1 (555) 123-4567", icon: Phone, color: "bg-green-500" },
    { id: 4, label: "New York Office", subtitle: "123 Main St, NY", icon: MapPin, color: "bg-red-500" },
    { id: 5, label: "Schedule Meeting", subtitle: "Book a time slot", icon: Calendar, color: "bg-orange-500" },
    { id: 6, label: "Project Manager", subtitle: "Active role", icon: Briefcase, color: "bg-indigo-500" },
  ];

  const filteredOptions = options.filter(
    (option) =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: Option) => {
    setSelected(option);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className="  flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* <h2 className="text-2xl font-bold text-gray-800 mb-2">Custom Dropdown</h2>
        <p className="text-gray-600 mb-6">Select an option from the dropdown below</p> */}

        <div className="relative" ref={dropdownRef}>
          {/* Dropdown Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between hover:border-blue-400 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              {selected ? (
                <>
                  <div className={`${selected.color} w-10 h-10 rounded-lg flex items-center justify-center text-white`}>
                    <selected.icon size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-800">{selected.label}</div>
                    <div className="text-sm text-gray-500">{selected.subtitle}</div>
                  </div>
                </>
              ) : (
                <span className="text-gray-500">Filter by Category</span>
              )}
            </div>
            <ChevronDown
              size={20}
              className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              {/* Search Bar */}
              <div className="p-3 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Options List */}
              <div className="max-h-64 overflow-y-auto">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleSelect(option)}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-blue-50 transition-colors duration-150 group"
                    >
                      <div className={`${option.color} w-10 h-10 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200`}>
                        <option.icon size={20} />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">{option.label}</div>
                        <div className="text-sm text-gray-500">{option.subtitle}</div>
                      </div>
                      {selected?.id === option.id && <Check size={20} className="text-blue-500" />}
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-8 text-center text-gray-500">No results found</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Selected Info Display */}
        {selected && (
          <div className="mt-6 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">Selected Option:</h3>
            <div className="flex items-center gap-3">
              <div className={`${selected.color} w-12 h-12 rounded-lg flex items-center justify-center text-white`}>
                <selected.icon size={24} />
              </div>
              <div>
                <div className="font-semibold text-gray-800">{selected.label}</div>
                <div className="text-sm text-gray-500">{selected.subtitle}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomDropdown;
