export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (바꾸면 기존 집계와 분리됩니다) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// TODO: 보여주기용 더미 값입니다. 나중에 실제 정보로 바꾸세요.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/username" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/in/username" },
    { id: "blog", title: "Blog", url: "https://example.com" },
  ],
};
