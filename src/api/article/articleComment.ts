/**
 * ╔══════════════════════════════════════════════════╗
 * ║                    AnixartJS                     ║
 * ║    https://github.com/theDesConnet/AnixartJS     ║
 * ║          Licensed under GPL-2.0 License          ║
 * ║                   by DesConnet                   ║
 * ╚══════════════════════════════════════════════════╝
 */

import type { CommonResult, ICommonCommentProcessRequest } from "../../models";
import type { IRequestOptions } from "../../core/http/httpTypes";
import { Anixart } from "../../core/anixartClient";
import {
  CommentAddResult,
  CommentDeleteResult,
  CommentEditResult,
  IArticleComment,
  ICommonCommentAddRequest,
  ICommonCommentAddResponse,
  ICommonCommentEditRequest,
  IPageableResponse,
  IProfile,
  IResponse,
  VoteType,
} from "../../models";

export class ArticleComment {
  public constructor(private readonly _client: Anixart) { }

  /**
   * Добавить комментарий к статье.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * Коды результата: {@link CommonResult}, {@link CommentAddResult}.
   *
   * @param articleId - ID статьи.
   * @param data - Данные запроса — {@link ICommonCommentAddRequest}.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Добавленный комментарий — {@link ICommonCommentAddResponse} с комментарием типа {@link IArticleComment}.
   *
   * @remarks
   
   *
   * @example
   * import { Anixart } from "anixartjs";
   * import type { ICommonCommentAddRequest } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const articleId = 123;
   * const comment: ICommonCommentAddRequest = {
   *   message: "Мне понравилась эта серия!",
   *   spoiler: false,
   * };
   *
   * const result = await client.endpoints.articleComment.add(
   *   articleId,
   *   comment,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.comment);
   */
  public async add(
    articleId: number,
    data: ICommonCommentAddRequest,
    options: IRequestOptions = {},
  ): Promise<ICommonCommentAddResponse<IArticleComment>> {
    return (
      await this._client.http.request<
        ICommonCommentAddResponse<IArticleComment>
      >({
        path: `/article/comment/add/${articleId}`,
        method: "POST",
        auth: { type: "Anixart" },
        resultEnum: CommentAddResult,
        body: {
          type: "JSON",
          data: {
            parentCommentId: data.parentCommentId ?? null,
            replyToProfileId: data.replyToProfileId ?? null,
            ...data,
          },
        },
        ...options,
      })
    ).data;
  }

  /**
   * Получить комментарий по ID.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * @param commentId - ID комментария.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Комментарий к статье — {@link IArticleComment}.
   *
   * @example
   * import { Anixart } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const commentId = 123;
   *
   * const result = await client.endpoints.articleComment.get(
   *   commentId,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result);
   */
  public async get(
    commentId: number,
    options: IRequestOptions = {},
  ): Promise<IArticleComment> {
    return (
      await this._client.http.request<IArticleComment>({
        path: `/article/comment/${commentId}`,
        method: "GET",
        auth: { type: "Anixart" },
        ...options,
      })
    ).data;
  }

  /**
   * Получить страницу комментариев статьи.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * @param articleId - ID статьи.
   * @param page - Номер страницы, начиная с 0. По умолчанию: 0.
   * @param sort - Порядок сортировки.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Страница результатов — {@link IPageableResponse} с элементами {@link IArticleComment}.
   *
   * @example
   * import { Anixart } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const articleId = 123;
   * const page = 0;
   * const sort = 0;
   *
   * const result = await client.endpoints.articleComment.all(
   *   articleId,
   *   page,
   *   sort,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.content);
   */
  public async all(
    articleId: number,
    page: number = 0,
    sort: number,
    options: IRequestOptions = {},
  ): Promise<IPageableResponse<IArticleComment>> {
    return (
      await this._client.http.request<IPageableResponse<IArticleComment>>({
        path: `/article/comment/all/${articleId}/${page}`,
        method: "GET",
        auth: { type: "Anixart" },
        query: {
          sort: sort,
        },
        ...options,
      })
    ).data;
  }

  /**
   * Получить популярные комментарии статьи.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * @param articleId - ID статьи.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Страница результатов — {@link IPageableResponse} с элементами {@link IArticleComment}.
   *
   * @example
   * import { Anixart } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const articleId = 123;
   *
   * const result = await client.endpoints.articleComment.popular(
   *   articleId,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.content);
   */
  public async popular(
    articleId: number,
    options: IRequestOptions = {},
  ): Promise<IPageableResponse<IArticleComment>> {
    return (
      await this._client.http.request<IPageableResponse<IArticleComment>>({
        path: `/article/comment/all/${articleId}/popular`,
        method: "GET",
        auth: { type: "Anixart" },
        ...options,
      })
    ).data;
  }

  /**
   * Удалить свой комментарий.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * Коды результата: {@link CommonResult}, {@link CommentDeleteResult}.
   *
   * @param commentId - ID комментария.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Ответ API — {@link IResponse} с кодами {@link CommentDeleteResult}.
   *
   * @remarks
   
   *
   * @example
   * import { Anixart } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const commentId = 123;
   *
   * const result = await client.endpoints.articleComment.delete(
   *   commentId,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.code);
   */
  public async delete(
    commentId: number,
    options: IRequestOptions = {},
  ): Promise<IResponse<CommentDeleteResult>> {
    return (
      await this._client.http.request<IResponse<CommentDeleteResult>>({
        path: `/article/comment/delete/${commentId}`,
        method: "GET",
        auth: { type: "Anixart" },
        resultEnum: CommentDeleteResult,
        ...options,
      })
    ).data;
  }

  /**
   * Изменить свой комментарий.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * Коды результата: {@link CommonResult}, {@link CommentEditResult}.
   *
   * @param commentId - ID комментария.
   * @param data - Данные запроса — {@link ICommonCommentEditRequest}.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Ответ API — {@link IResponse} с кодами {@link CommentEditResult}.
   *
   * @remarks
   
   *
   * @example
   * import { Anixart } from "anixartjs";
   * import type { ICommonCommentEditRequest } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const commentId = 123;
   * const comment: ICommonCommentEditRequest = {
   *   message: "Мне понравилась эта серия!",
   *   spoiler: false,
   * };
   *
   * const result = await client.endpoints.articleComment.edit(
   *   commentId,
   *   comment,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.code);
   */
  public async edit(
    commentId: number,
    data: ICommonCommentEditRequest,
    options: IRequestOptions = {},
  ): Promise<IResponse<CommentEditResult>> {
    return (
      await this._client.http.request<IResponse<CommentEditResult>>({
        path: `/article/comment/edit/${commentId}`,
        method: "POST",
        auth: { type: "Anixart" },
        resultEnum: CommentEditResult,
        body: {
          type: "JSON",
          data: data,
        },
        ...options,
      })
    ).data;
  }

  /**
   * Получить страницу комментариев профиля к статьям.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * @param profileId - ID профиля.
   * @param page - Номер страницы, начиная с 0. По умолчанию: 0.
   * @param sort - Порядок сортировки.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Страница результатов — {@link IPageableResponse} с элементами {@link IArticleComment}.
   *
   * @example
   * import { Anixart } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const profileId = 123;
   * const page = 0;
   * const sort = 0;
   *
   * const result = await client.endpoints.articleComment.profileComments(
   *   profileId,
   *   page,
   *   sort,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.content);
   */
  public async profileComments(
    profileId: number,
    page: number = 0,
    sort: number,
    options: IRequestOptions = {},
  ): Promise<IPageableResponse<IArticleComment>> {
    return (
      await this._client.http.request<IPageableResponse<IArticleComment>>({
        path: `/article/comment/all/profile/${profileId}/${page}`,
        method: "GET",
        auth: { type: "Anixart" },
        query: {
          sort: sort,
        },
        ...options,
      })
    ).data;
  }

  /**
   * Получить страницу ответов на комментарий.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * @param commentId - ID комментария.
   * @param page - Номер страницы, начиная с 0. По умолчанию: 0.
   * @param sort - Порядок сортировки.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Страница результатов — {@link IPageableResponse} с элементами {@link IArticleComment}.
   *
   * @example
   * import { Anixart } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const commentId = 123;
   * const page = 0;
   * const sort = 0;
   *
   * const result = await client.endpoints.articleComment.replies(
   *   commentId,
   *   page,
   *   sort,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.content);
   */
  public async replies(
    commentId: number,
    page: number = 0,
    sort: number,
    options: IRequestOptions = {},
  ): Promise<IPageableResponse<IArticleComment>> {
    return (
      await this._client.http.request<IPageableResponse<IArticleComment>>({
        path: `/article/comment/replies/${commentId}/${page}`,
        method: "POST",
        auth: { type: "Anixart" },
        query: {
          sort: sort,
        },
        ...options,
      })
    ).data;
  }

  /**
   * Оценить комментарий.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * @param commentId - ID комментария.
   * @param vote - Оценка комментария или статьи — {@link VoteType}.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Ответ API — {@link IResponse}.
   *
   * @remarks
   
   *
   * @example
   * import { Anixart, VoteType } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const commentId = 123;
   * const vote = VoteType.Like;
   *
   * const result = await client.endpoints.articleComment.vote(
   *   commentId,
   *   vote,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.code);
   */
  public async vote(
    commentId: number,
    vote: VoteType,
    options: IRequestOptions = {},
  ): Promise<IResponse> {
    return (
      await this._client.http.request<IResponse>({
        path: `/article/comment/vote/${commentId}/${vote}`,
        method: "GET",
        auth: { type: "Anixart" },
        ...options,
      })
    ).data;
  }

  /**
   * Получить страницу профилей, оценивших комментарий.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * @param commentId - ID комментария.
   * @param page - Номер страницы, начиная с 0. По умолчанию: 0.
   * @param sort - Порядок сортировки. По умолчанию: 0.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Страница результатов — {@link IPageableResponse} с элементами {@link IProfile}.
   *
   * @example
   * import { Anixart } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const commentId = 123;
   * const page = 0;
   * const sort = 0;
   *
   * const result = await client.endpoints.articleComment.votes(
   *   commentId,
   *   page,
   *   sort,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.content);
   */
  public async votes(
    commentId: number,
    page: number = 0,
    sort: number = 0,
    options: IRequestOptions = {},
  ): Promise<IPageableResponse<IProfile>> {
    return (
      await this._client.http.request<IPageableResponse<IProfile>>({
        path: `/article/comment/votes/${commentId}/${page}`,
        method: "POST",
        auth: { type: "Anixart" },
        query: {
          sort: sort,
        },
        ...options,
      })
    ).data;
  }

  /**
   * Выполнить модерационную обработку комментария к статье.
   *
   * Токен клиента передаётся в query.
   *
   * @param commentId - ID комментария.
   * @param data - Данные модерационного действия — {@link ICommonCommentProcessRequest}.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Ответ API — {@link IResponse}.
   *
   * @remarks
   * Для выполнения модерационного действия необходимы соответствующие права.
   *
   * @example
   * import { Anixart } from "anixartjs";
   * import type { ICommonCommentProcessRequest } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const commentId = 123;
   * const data: ICommonCommentProcessRequest = {
   *   message: "Текст исходного комментария",
   *   reason: "Комментарий содержит спойлер",
   *   banReason: null,
   *   banExpires: null,
   *   is_spoiler: true,
   *   is_deleted: false,
   *   is_banned: false,
   * };
   *
   * const result = await client.endpoints.articleComment.process(
   *   commentId,
   *   data,
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.code);
   */
  public async process(
    commentId: number,
    data: ICommonCommentProcessRequest,
    options: IRequestOptions = {},
  ): Promise<IResponse> {
    return (
      await this._client.http.request<IResponse>({
        path: `/article/comment/process/${commentId}`,
        method: "POST",
        auth: { type: "Anixart", required: true },
        body: {
          type: "JSON",
          data,
        },
        ...options,
      })
    ).data;
  }
}
