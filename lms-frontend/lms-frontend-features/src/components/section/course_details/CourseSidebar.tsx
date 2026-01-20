type CourseSidebarProps = {
  tags: [{id:number,name:string}];
  stats: {
    sections: number;
    students: number;
    durationMinutes: number;
    totalLectures: number;
  };
};

export default function CourseSidebar({ tags, stats }: CourseSidebarProps) {
  console.log("CourseSidebar Tags:", tags);
  return (
    <div className="space-y-6 mt-10 xl:max-w-[300px] 2xl:min-w-[380px] 2xl:max-w-md ">

      {/* Course Tags Section */}
      <div className="p-5 bg-white rounded-xl  shadow-sm border border-gray-300">
        <h2 className="font-semibold text-lg mb-3">Course Tags</h2>

        <div className="flex flex-wrap gap-2">
          {tags?.map((tag) => (
            <span
              key={tag.id}
              className="px-3 py-1 text-sm bg-teal-50 text-teal-700 rounded-full border border-teal-100"
            >
              {tag.name}
            </span>
          ))}
        </div>
      </div>

      {/* Course Statistics Section */}
      <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-300">
        <h2 className="font-semibold text-lg mb-4">Course Statistics</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Total Sections</span>
            <span className="font-medium">{stats.sections}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Students</span>
            <span className="font-medium">
              {(stats.students/1000).toLocaleString()}K
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Duration</span>
            <span className="font-medium">{stats?.durationMinutes/60}h</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Total Lectures</span>
            <span className="font-medium">{stats?.totalLectures}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
