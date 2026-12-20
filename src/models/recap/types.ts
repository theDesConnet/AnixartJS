import { IResponse } from "../common/types";
import { RecapSlideType } from "./enums";

export type RecapSlide =
  | IRecapIntroSlide
  | IRecapEpisodesSlide
  | IRecapTopReleasesSlide
  | IRecapGenresSlide
  | IRecapDubsSlide
  | IRecapMonthsSlide
  | IRecapCalendarSlide
  | IRecapHoursSlide
  | IRecapRecordsSlide
  | IRecapCriticSlide
  | IRecapCommentsSlide
  | IRecapAuthorSlide
  | IRecapChannelsSlide
  | IRecapFansSlide
  | IRecapFeedSlide
  | IRecapBadgesSlide
  | IRecapPercentileSlide
  | IRecapSummarySlide
  | IRecapGiftsSlide;

export interface IRecapResponse extends IResponse {
  recap: IRecap;
}

export interface IRecap {
  year: number;
  period_from: string;
  period_to: string;
  profile: IRecapProfile;
  slides: RecapSlide[];
}

export interface IRecapProfile {
  id: number;
  login: string;
  avatar: string;
}

export interface IRecapRelease {
  id: number;
  title_ru: string;
  image: string;
}

export interface IRecapTopRelease extends IRecapRelease {
  episode_count: number;
}

export interface IRecapCompletedRelease extends IRecapRelease {
  episodes_total: number;
}

export interface IRecapGenre {
  name: string;
  share: number;
}

export interface IRecapDub {
  name: string;
  share: number;
  episode_count: number;
  icon?: string;
}

export interface IRecapLists {
  dropped: number;
  on_hold: number;
  planned: number;
  completed: number;
}

export interface IRecapChannel {
  id: number;
  title: string;
  avatar: string;
  is_blog: boolean;
}

export interface IRecapOwnChannel
  extends Omit<IRecapChannel, "is_blog"> {
  is_new: boolean;
  is_creator: boolean;
  like_count: number;
  post_count: number;
  comment_count: number;
  cover: string;
  subscriber_count: number;
  is_verified: boolean;
}

export interface IRecapFeedChannel extends IRecapChannel {
  like_count: number;
}

export interface IRecapCommentSource {
  id: number;
  title: string;
  image: string;
  is_blog: boolean;
}

export interface IRecapComment {
  id: number;
  kind: string;
  message: string;
  is_spoiler: boolean;
  like_count: number;
  timestamp: number;
  source: IRecapCommentSource;
}

export interface IRecapArticleImage {
  url: string;
  width: number;
  height: number;
}

export interface IRecapArticle {
  id: number;
  text: string;
  image?: IRecapArticleImage | null;
  like_count: number;
  comment_count: number;
  repost_count: number;
  timestamp: number;
  channel: IRecapChannel;
}

export interface IRecapFan extends IRecapProfile {
  like_count: number;
}

export interface IRecapBadge {
  id: number;
  name: string;
  image: string;
}

export interface IRecapGift extends IRecapBadge {
  owned: boolean;
}

export interface IRecapIntroSlide {
  type: RecapSlideType.Intro;
}

export interface IRecapEpisodesSlide {
  type: RecapSlideType.Episodes;
  minutes: number;
  active_days: number;
  episode_count: number;
}

export interface IRecapTopReleasesSlide {
  type: RecapSlideType.TopReleases;
  releases: IRecapTopRelease[];
}

export interface IRecapGenresSlide {
  type: RecapSlideType.Genres;
  genres: IRecapGenre[];
}

export interface IRecapDubsSlide {
  type: RecapSlideType.Dubs;
  dubs: IRecapDub[];
}

export interface IRecapMonthsSlide {
  type: RecapSlideType.Months;
  counts: number[];
}

export interface IRecapCalendarSlide {
  type: RecapSlideType.Calendar;
  daily_counts: number[];
}

export interface IRecapHoursSlide {
  type: RecapSlideType.Hours;
  utc_counts: number[];
}

export interface IRecapRecordsSlide {
  type: RecapSlideType.Records;
  lists: IRecapLists;
  best_day: string;
  best_day_count: number;
  streak_from: string;
  streak_to: string;
  streak_days: number;
  longest_completed: IRecapCompletedRelease;
}

export interface IRecapCriticSlide {
  type: RecapSlideType.Critic;
  votes: number[];
  best_rated: IRecapRelease[];
  vote_count: number;
  vote_average: number;
  favorite_count: number;
}

export interface IRecapCommentsSlide {
  type: RecapSlideType.Comments;
  best: IRecapComment;
  like_count: number;
  reply_count: number;
  comment_count: number;
}

export interface IRecapAuthorSlide {
  type: RecapSlideType.Author;
  best: IRecapArticle;
  like_count: number;
  post_count: number;
  daily_counts: number[];
  repost_count: number;
  comment_count: number;
}

export interface IRecapChannelsSlide {
  type: RecapSlideType.Channels;
  channels: IRecapOwnChannel[];
}

export interface IRecapFansSlide {
  type: RecapSlideType.Fans;
  fans: IRecapFan[];
}

export interface IRecapFeedSlide {
  type: RecapSlideType.Feed;
  channels: IRecapFeedChannel[];
  liked_count: number;
  has_own_channels: boolean;
}

export interface IRecapBadgesSlide {
  type: RecapSlideType.Badges;
  total: number;
  badges: IRecapBadge[];
}

export interface IRecapPercentileSlide {
  type: RecapSlideType.Percentile;
  percentile: number;
}

export interface IRecapSummarySlide {
  type: RecapSlideType.Summary;
}

export interface IRecapGiftsSlide {
  type: RecapSlideType.Gifts;
  badges: IRecapGift[];
}