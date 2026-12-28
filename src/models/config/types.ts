/**
 * ╔══════════════════════════════════════════════════╗
 * ║                    AnixartJS                     ║
 * ║    https://github.com/theDesConnet/AnixartJS     ║
 * ║          Licensed under GPL-2.0 License          ║
 * ║                   by DesConnet                   ║
 * ╚══════════════════════════════════════════════════╝
 */

import { IResponse } from "../common/types";
import { ITheme } from "../profile/types";

/** Версия AnixPlayer и ссылки на загрузку. */
export interface IAnixPlayerConfigResponse {
    download_links: Record<string, string>;
    last_version_code: number;
    whats_new: string;
}

/** Серверные настройки приложения: функции, версии и адреса сервисов. */
export interface IToggleResponse {
    adBannerDelay: number;
    adBannerSizeType: number;
    adInterstitialDelay: number;

    codecProfile: string;

    impMessageEnabled: boolean;

    inAppUpdates: boolean;
    inAppUpdatesFlexibleDelay: number;
    inAppUpdatesImmediate: boolean;

    kodikIframeAd: boolean;

    lastGPVersionCode: number;
    lastVersionCode: number;

    minBlogCreateRatingScore: number;
    minGPVersionCode: number;
    minVersionCode: number;

    overrideGPVersion: boolean;

    sibnetRandUserAgent: boolean;

    snowfall: boolean;

    sponsorshipAvailable: boolean;
    sponsorshipPromotion: boolean;

    whatsNew: string;
    downloadLink: string;
    gpWhatsNew: string;
    gpDownloadLink: string;

    impMessageText: string;
    impMessageBackgroundColor: string;
    impMessageTextColor: string;
    impMessageLink: string;

    adBannerBlockId: string;
    adInterstitialBlockId: string;

    kodikVideoLinksUrl: string;
    sibnetUserAgent: string;
    torlookUrl: string;
    baseUrl: string;
    iframeEmbedUrl: string;
    kodikAdIframeUrl: string;
    editorUrl: string;
    staticDomain: string;
    sponsorshipText: string;
    pageNoConnectionUrl: string;

    searchBarIconUrl: string;
    searchBarIconTint: boolean;
    searchBarIconAction: string;
    searchBarIconValue: string;

    googleAuthAvailable: boolean;
    telegramAuthAvailable: boolean;
    vkAuthAvailable: boolean;
    consentRequired: boolean;
    yandexAuthAvailable?: boolean;

    bulletins?: IBulletin[] | null;

    adTvBlockId?: string | null;
    swiftPlayerLegacy?: boolean | null;
}

/** Адреса API и доступные способы авторизации. */
export interface IConfigUrlsResponse{
    api_urls: string[];
    editor_url?: string;
    static_domain?: string;
    should_use_mirror_urls: boolean;
    google_auth_available: boolean;
    telegram_auth_available: boolean;
    vk_auth_available: boolean;
    yandex_auth_available: boolean;
    consent_required: boolean;
}

export interface IBulletin {
  id: number;
  title: string | null;
  text: string | null;
  icon: IBulletinIcon | null;

  accentLight: string | null;
  accentDark: string | null;

  titleColorLight: string | null;
  titleColorDark: string | null;

  textColorLight: string | null;
  textColorDark: string | null;

  surface: string;
  surfaceDark: string | null;

  theme: Omit<ITheme, "name" | "id"> | null;
  themeDark: Omit<ITheme, "name" | "id"> | null;

  stroke: IBulletinStroke | null;
  strokeDark: IBulletinStroke | null;

  action: IBulletinAction | null;
  buttons: IBulletinButton[];

  isDismissible: boolean;
  dismissHours: number | null;
  endsAt: number | null;
}

export interface IBulletinIcon {
  url: string;
  tint: boolean;
  badge: boolean;
}

export interface IBulletinAction {
  type: number;
  value: string;
}

export type BulletinButtonStyle =
  | "filled"
  | "tonal"
  | "text";

export interface IBulletinButton {
  text: string;
  style: BulletinButtonStyle;
  action: IBulletinAction;

  colorLight: string | null;
  colorDark: string | null;

  textColorLight: string | null;
  textColorDark: string | null;
}

export interface IBulletinStroke {
  width: number;
  color: string | null;
  color_end: string | null;
  angle: string | null;
  style: "solid" | "dashed" | "dotted";
  dash: number;
  gap: number;
}

export interface IBulletinsResponse extends IResponse {
  bulletins: IBulletin[];
  refresh_seconds?: number | null;
}