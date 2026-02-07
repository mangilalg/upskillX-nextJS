import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CourseCard({ 
  course, 
  enrollmentId,
  actionType = "enroll",
  showPrice = true,
  onActionClick 
}) {
  const router = useRouter();

  const handleEnroll = () => {
    if (onActionClick) {
      onActionClick(course._id);
    } else {
      router.push(`/courses/enroll/${course._id}`);
    }
  };

  const handleViewCourse = () => {
    router.push(`/courses/${course._id}`);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full">
      {/* Image Section with Badges */}
      <div className="relative flex-shrink-0">
        {course.poster ? (
          <img
            src={course.poster}
            alt={course.name}
            className="w-full h-56 object-cover"
          />
        ) : (
          <div className="w-full h-56 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-center font-semibold px-4">{course.name}</span>
          </div>
        )}

        {/* Duration Badge */}
        {course.duration && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            {course.duration}
          </div>
        )}

        {/* Price Badge */}
        {showPrice && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
            <span className="text-indigo-600 font-bold text-lg">
              ${course.price}
            </span>
          </div>
        )}

        {/* Category Badge */}
        {course.category && (
          <div className="absolute bottom-4 left-4">
            <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-semibold capitalize">
              {course.category}
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-indigo-600 transition duration-300 line-clamp-2">
          {course.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
          {course.description}
        </p>

        {/* Action Button */}
        {actionType === "enroll" ? (
          <button
            onClick={handleEnroll}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 mt-auto"
          >
            Enroll Now
          </button>
        ) : (
          <Link
            href={`/courses/${course._id}`}
            className="w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 mt-auto block"
          >
            View Course
          </Link>
        )}
      </div>
    </div>
  );
}
