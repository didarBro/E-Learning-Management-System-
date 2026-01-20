type CourseType = {
  id: number;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  rating: number;
  totalRatings: number;
  students: number;
  duration: string;
  lectures: number;
  level: string;
  language: string;
  lastUpdated: string;
  price: number;
  originalPrice: number;
  discount: number;
  thumbnail: string;
  instructor: {
    name: string;
    title: string;
    avatar: string;
  };
  features: string[];
};
type CourseTypeProps={
  course:CourseType,
  index:number
}

export type {CourseTypeProps, CourseType} 