import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-primary-puple-dark w-full sticky top-0 px-4 py-2 flex flex-row flex-nowrap items-center justify-between">
      <Link href="/" className="text-white font-bold flex flex-row flex-nowrap">
        <Image
          src="/logo-white-fit.png"
          alt="My 대시보드"
          width="20"
          height="1"
          className="mx-1"
        />
        <p className="text-xl">My Board</p>
      </Link>
      <div className="flex flex-row flex-nowrap items-center gap-2">
        <Link href="/" className="p-2 text-sm h-fit text-white">
          Velog
        </Link>
        <Link href="/" className="p-2 text-sm h-fit text-white">
          GitHub
        </Link>
      </div>
    </header>
  );
}
