export interface TagProps {
  name: string;
  translationKey: string;
  icon: any;
  isLast?: boolean;
}

const tags: TagProps[] = [
  {
    name: "action",
    translationKey: "genres.action",
    icon: "action",
  },
  {
    name: "adventure",
    translationKey: "genres.adventure",
    icon: "adventure",
  },
  {
    name: "animation",
    translationKey: "genres.animation",
    icon: "animation",
  },
  {
    name: "comedy",
    translationKey: "genres.comedy",
    icon: "comedy",
  },
  {
    name: "crime",
    translationKey: "genres.crime",
    icon: "crime",
  },
  {
    name: "documentary",
    translationKey: "genres.documentary",
    icon: "documentary",
  },
  {
    name: "drama",
    translationKey: "genres.drama",
    icon: "drama",
  },
  {
    name: "family",
    translationKey: "genres.family",
    icon: "family",
  },
  {
    name: "fantasy",
    translationKey: "genres.fantasy",
    icon: "fantasy",
  },
  {
    name: "history",
    translationKey: "genres.history",
    icon: "history",
  },
  {
    name: "horror",
    translationKey: "genres.horror",
    icon: "horror",
  },
  {
    name: "music",
    translationKey: "genres.music",
    icon: "music",
  },
  {
    name: "romance",
    translationKey: "genres.romance",
    icon: "romance",
  },
  {
    name: "science_fiction",
    translationKey: "genres.scienceFiction",
    icon: "science_fiction",
  },
  {
    name: "thriller",
    translationKey: "genres.thriller",
    icon: "thriller",
  },
  {
    name: "tv_movie",
    translationKey: "genres.tvMovie",
    icon: "tv_movie",
  },
  {
    name: "war",
    translationKey: "genres.war",
    icon: "war",
  },
  {
    name: "western",
    translationKey: "genres.western",
    icon: "western",
    isLast: true,
  },
];

export default tags;
