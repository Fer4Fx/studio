export type Game = {
  slug: string;
  title: string;
  releaseDate: string;
  description: string;
  longDescription: string;
  coverImage: {
    id: string;
  };
  platforms: string[];
  gallery: {
    id:string;
  }[];
};

export type NewsArticle = {
  title: string;
  link: string;
  summary: string;
};

export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
};
