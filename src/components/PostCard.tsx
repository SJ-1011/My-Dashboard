"use client";

import Link from "next/link";

interface PostCardProps {
  title: string;
  time: string;
  exercise: boolean;
  study: boolean;
  work: boolean;
}

export default function PostCard({
  title,
  time,
  exercise,
  study,
  work,
}: PostCardProps) {
  const baseClasses =
    "aspect-square text-xs gap-1 rounded-2xl w-full flex flex-col flex-nowrap justify-center items-center";
  const getClasses = (active: boolean) =>
    active
      ? "bg-white border-2 border-[#36A9B7] text-[#36A9B7]"
      : "bg-[#36A9B7] text-[#218B97]";

  const exerciseClasses = getClasses(exercise);
  const studyClasses = getClasses(study);
  const workClasses = getClasses(work);

  const timeSlice = time.slice(0, 11);

  return (
    <article className="rounded-2xl overflow-hidden shadow-[0_0_5px_rgba(0,0,0,0.2)] flex flex-col flex-nowrap">
      <div className="w-full bg-white p-4 pb-3 flex flex-row flex-nowrap justify-between items-center">
        <p className="text-lg font-bold">{timeSlice}</p>
        <Link
          href="/"
          className="border border-primary-gray text-primary-gborder-primary-gray rounded-2xl text-xs py-1 px-2"
        >
          보러가기
        </Link>
      </div>
      <div className="bg-primary-aqua flex flex-col flex-nowrap justify-between p-8 pt-4 gap-3">
        <p className="text-lg font-bold text-white">「 {title} 」</p>
        <div className="flex flex-row flex-nowrap justify-between gap-4">
          <button className={`${baseClasses} ${exerciseClasses}`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1"
              stroke={exercise ? `#36A9B7` : "#218B97"}
              className="size-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z"
              />
            </svg>
            운동하기
          </button>
          <button className={`${baseClasses} ${studyClasses}`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1"
              stroke={study ? `#36A9B7` : "#218B97"}
              className="size-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
              />
            </svg>
            공부하기
          </button>
          <button className={`${baseClasses} ${workClasses}`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1"
              stroke={work ? `#36A9B7` : "#218B97"}
              className="size-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
              />
            </svg>
            지원하기
          </button>
        </div>
      </div>
    </article>
  );
}
