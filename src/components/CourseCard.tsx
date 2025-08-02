import { Calendar, Users } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function CourseCard({
  title,
  description,
  img,
  numStuds,
  start,
  end,
}: {
  img: string;
  title: string;
  description: string;
  numStuds: number;
  start: string;
  end: string;
}) {
  return (
    <li className="bg-white list-none rounded-md shadow-md shadow-[#c8c7c793]">
      <div
        className={`w-full h-[300px] rounded-t-md`}
        style={{
          background: `url(${img})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* padding wrapper */}
      <div className="px-4 py-5">
        <h1 className="capitalize font-bold text-[var(--heading)] text-xl">
          {title}
        </h1>
        <p className="text-">
          {description?.length > 40
            ? `${description?.slice(0, 40)}..`
            : description}
          .
        </p>
        <div className="flex justify-between items-center mt-3">
          <div className="space-x-2">
            <Calendar />
            <span className="text-sm">{start}</span>&mdash;{" "}
            <span className="text-sm">{end}</span>
          </div>
          <p className="space-x-2">
            <Users />
            <span className="text-sm font-bold">{numStuds}</span>
            <span>students</span>
          </p>
        </div>

        <button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 p-2 px-4 rounded-md text-white cursor-pointer mt-4">
          Details
        </button>
      </div>
    </li>
  );
}
