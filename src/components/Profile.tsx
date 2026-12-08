import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        priority
        unoptimized
        className="h-36 w-36 rounded-full border-2 border-gray-200 object-cover sm:h-40 sm:w-40 dark:border-gray-700"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-base text-gray-600 dark:text-gray-400">{bio}</p>
    </section>
  );
}
