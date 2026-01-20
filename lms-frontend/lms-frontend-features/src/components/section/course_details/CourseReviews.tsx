import React, { useState } from "react";
import { Star, Check } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type Review = {
  id: number;
  name: string;
  avatar: string;
  verified: boolean;
  rating: number;
  title: string;
  content: string;
  time: string;
  helpfulCount: number;
};

const data: Review[] = [
  {
    id: 1,
    name: "Michael Chen",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    verified: true,
    rating: 5,
    title: "Excellent course with practical examples",
    content:
      "This course exceeded my expectations! Sarah explains complex concepts in a very clear and understandable way. The projects are practical and helped me build a solid portfolio. I landed a React developer job just 3 months after completing this course.",
    time: "2 days ago",
    helpfulCount: 24,
  },
  {
    id: 2,
    name: "Emily Rodriguez",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    verified: true,
    rating: 4,
    title: "Very helpful course",
    content:
      "Great course for beginners. Learned a lot about React and practical project building.",
    time: "1 week ago",
    helpfulCount: 15,
  },
];


const ReviewSection = ({reviews}:{reviews:any}) => {
  console.log('reviews', reviews);

  // this is for featching data for reviews from api
  const [sortBy, setSortBy] = useState("Oldest First");
  const [filterRating, setFilterRating] = useState("All Ratings");

  return (
    <div className="    my-10 space-y-6">
      {/* Rating Summary */}
      <div className="bg-white p-8 rounded-xl  shadow">
        <h2 className="text-lg font-semibold mb-2">Student Reviews</h2>
        <div className="flex items-center gap-6 mb-4">
          <div className="text-4xl font-bold">4.8</div>
          <div className="flex flex-col">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < 4 ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-gray-500">Course Rating</div>
            <div className="text-xs text-gray-400">10,556 reviews</div>
          </div>
        </div>

        {/* Rating Bars */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-2">
              <span>{star} <Star className="w-4 h-4 inline text-yellow-400" /></span>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className={`h-2 rounded-full bg-yellow-400`}
                  style={{
                    width:
                      star === 5
                        ? "78%"
                        : star === 4
                        ? "18%"
                        : star === 3
                        ? "3%"
                        : star === 2
                        ? "1%"
                        : "0%",
                  }}
                ></div>
              </div>
              <span className="text-sm text-gray-500">
                {star === 5
                  ? "78%"
                  : star === 4
                  ? "18%"
                  : star === 3
                  ? "3%"
                  : star === 2
                  ? "1%"
                  : "0%"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex justify-between items-center gap-4">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-200 rounded-md px-3 py-2"
        >
          <option>Oldest First</option>
          <option>Newest First</option>
        </select>
        <select
          value={filterRating}
          onChange={(e) => setFilterRating(e.target.value)}
          className="border border-gray-200 rounded-md px-3 py-2"
        >
          <option>All Ratings</option>
          <option>5 Stars</option>
          <option>4 Stars</option>
        </select>
      </div>

      {/* Reviews */}
      <div className="space-y-6">
        {data?.map((review) => (
          <div key={review.id} className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center gap-4 mb-2">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <div className="flex items-center gap-2 font-semibold">
                  {review.name}
                  {review.verified && (
                    <span className="flex items-center gap-1 text-green-500 text-xs font-normal">
                      <Check className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-400">{review.time}</div>
              </div>
            </div>
            <div className="flex items-center mb-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < review.rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <h3 className="font-semibold mb-1">{review.title}</h3>
            <p className="text-gray-600 mb-2">{review.content}</p>
            <div className="flex gap-4 text-gray-500 text-sm">
              <button>Helpful ({review.helpfulCount})</button>
              <button>Report</button>
            </div>
          </div>
        ))}
      </div>
{/* 
   <div className="grid w-full gap-3">
      <Label htmlFor="message-2">Your Review</Label>
      <Textarea placeholder="Type your Review here." id="message-2" />
      <button className="self-end cursor-pointer bg-black text-white rounded-2xl px-4 py-2 w-fit">Submit Review</button>
    </div> */}
    </div>
  );
};

export default ReviewSection;
