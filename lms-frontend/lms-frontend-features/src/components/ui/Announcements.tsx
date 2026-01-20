import React from 'react';

// --- Type Definitions ---
interface Announcement {
  id: number;
  author: string;
  authorInitials: string; // Used for the avatar circle
  postedTime: string; // e.g., "3 months ago"
  title: string;
  content: string; // The full content text
  linkText?: string;
  linkUrl?: string;
  academyName: string;
}

// --- Mock Data (Replace with real data fetching in your application) ---
const mockAnnouncements: Announcement[] = [
  {
    id: 1,
    author: 'RougeNeuron',
    authorInitials: 'RN',
    postedTime: '3 months ago',
    title: '20 books necessary even after AI coding revolution',
    content: `Hello,

AI is imminent. As all our courses highlight, Software = People + Programs. AI will take a while to master this balance since even humans haven't been able to achieve it in over 50 years of field going mainstream.

Based on 20 years of professional software engineering experience, I have compiled a list of 20 books that will help every software professional, engineers as well as people managers. In its current state AI is getting faster at coding tasks but software engineering is something more than just coding.

The collection is not just list of recommendations but a compilation of notes and guidance of implementation in an AI empowered setup.`,
    linkText: '20 Books useful even in AI enabled software teams',
    linkUrl: '#',
    academyName: 'RougeNeuron Academy'
  },
  {
    id: 2,
    author: 'RougeNeuron',
    authorInitials: 'RN',
    postedTime: '3 months ago',
    title: '20 books necessary even after AI coding revolution',
    content: `Hello,

AI is imminent. As all our courses highlight, Software = People + Programs. AI will take a while to master this balance since even humans haven't been able to achieve it in over 50 years of field going mainstream.

Based on 20 years of professional software engineering experience, I have compiled a list of 20 books that will help every software professional, engineers as well as people managers. In its current state AI is getting faster at coding tasks but software engineering is something more than just coding.

The collection is not just list of recommendations but a compilation of notes and guidance of implementation in an AI empowered setup.`,
    linkText: '20 Books useful even in AI enabled software teams',
    linkUrl: '#',
    academyName: 'RougeNeuron Academy'
  },
  // Add more announcements here if needed
];


// Helper Component for a single announcement item
const AnnouncementItem: React.FC<{ announcement: Announcement }> = ({ announcement }) => {
  const { authorInitials, author, postedTime, title, content, linkText, linkUrl, academyName } = announcement;

  // Function to render the content preserving line breaks (simulates pre-wrap or markdown)
  const renderContent = (text: string) => {
    return text.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        <br />
      </React.Fragment>
    ));
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg border border-gray-200 mb-8">
      {/* Header (Avatar and Metadata) */}
      <div className="flex items-start mb-6">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold text-lg mr-4 shadow">
          {authorInitials}
        </div>
        <div>
          <p className="font-medium text-gray-800">{author}</p>
          <p className="text-sm text-gray-500">
            posted an announcement <span className="mx-1">&middot;</span> {postedTime}
          </p>
        </div>
      </div>

      {/* Announcement Title */}
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-snug">
        {title}
      </h2>

      {/* Announcement Body */}
      <div className="text-base text-gray-700 space-y-4">
        {/* Main Content (using renderContent to handle line breaks) */}
        <p className="whitespace-pre-line leading-relaxed">
            {renderContent(content)}
        </p>
        
        {/* Dynamic Link */}
        {linkText && (
          <p className="mt-4">
            <a href={linkUrl} className="text-indigo-600 hover:text-indigo-800 font-medium underline transition duration-150 ease-in-out">
              {linkText}
            </a>
          </p>
        )}

        {/* Footer Text */}
        <div className="pt-4 border-t border-gray-100 mt-6 text-gray-600 space-y-3 text-sm">
          <p>You may read hardcopy/ebook or listen as audiobook. But please do so thoroughly. Each book is already a summary of years worth of research, summarizing it further may lead to incorrect assumptions! As always, verify the facts.</p>
          <p className="font-semibold">Listen. Learn. Think. Share.</p>
        </div>
      </div>

      {/* Signature */}
      <div className="mt-8 pt-4 border-t border-gray-100 text-gray-800 text-sm">
        <p>Regards,</p>
        <p className="font-semibold">{academyName}</p>
      </div>
    </div>
  );
};


// Main Announcements Component
const Announcements: React.FC = () => {
  if (mockAnnouncements.length === 0) {
    return (
      <div className="  text-center text-gray-500">
        No announcements have been posted yet.
      </div>
    );
  }

  return (
    <div className="w-full">
      {mockAnnouncements.map(announcement => (
        <AnnouncementItem key={announcement.id} announcement={announcement} />
      ))}
    </div>
  );
};

export default Announcements;