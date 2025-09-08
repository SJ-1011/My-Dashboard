import PostCard from "@/components/PostCard";
import { GetPosts } from "@/utils/get";
import Link from "next/link";

export default async function Home() {
  const data = await GetPosts();

  const convertToKST = (utcTime: string) =>
    new Date(utcTime).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });

  return (
    <main>
      {/* 뒷 배경 */}
      <div className="absolute -z-50 top-0 w-full max-w-full h-52 bg-primary-puple-dark"></div>
      {/* 여기부터 Section */}
      <section className="bg-white shadow-[0_0_10px_rgba(0,0,0,0.2)] p-8 w-9/10 mx-auto rounded-2xl my-8 flex flex-col flex-nowrap gap-2">
        <p className="text-xl font-bold mb-8">사용자님, 안녕하세요! 😊</p>
        <Link
          href="/"
          className="w-full bg-primary-green p-4 rounded-2xl text-white text-center"
        >
          velog 가기
        </Link>
        <Link
          href="/"
          className="w-full border border-primary-green p-4 rounded-2xl text-primary-green text-center"
        >
          github 가기
        </Link>
      </section>
      <section className="p-4 flex flex-col flex-nowrap gap-4">
        <p className="text-xl font-bold">사용자님의 하루 👀</p>

        {data.map((post, index) => (
          <PostCard
            key={index}
            title={post.title}
            exercise={post.exercise}
            study={post.study}
            time={convertToKST(post.created_at)}
            work={post.work}
          />
        ))}
      </section>
    </main>
  );
}
