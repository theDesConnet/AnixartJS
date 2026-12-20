/**
 * ╔══════════════════════════════════════════════════╗
 * ║                    AnixartJS                     ║
 * ║    https://github.com/theDesConnet/AnixartJS     ║
 * ║          Licensed under GPL-2.0 License          ║
 * ║                   by DesConnet                   ║
 * ╚══════════════════════════════════════════════════╝
 */

import type { IRequestOptions } from "../core/http/httpTypes";
import { Anixart } from "../core/anixartClient";
import { IRecapResponse } from "../models";

export class Recap {
  public constructor(private readonly _client: Anixart) {}

  /**
   * Получить персональные итоги года.
   *
   * Токен клиента передаётся в query, если задан.
   *
   * @param year - Год, за который необходимо получить итоги.
   * @param key - Ключ для получения итогов.
   * @param options - Параметры запроса: таймаут, сигнал отмены, версия API и обработка ошибок.
   * @returns Итоги года и слайды статистики — {@link IRecapResponse}.
   *
   * @example
   * import { Anixart } from "anixartjs";
   *
   * const client = new Anixart({ token: "YOUR_ANIXART_TOKEN" });
   *
   * const result = await client.endpoints.recap.view(
   *   2026,
   *   "recap_key",
   *   { timeoutMs: 15_000 },
   * );
   * console.log(result.recap);
   */
  public async view(
    year: number,
    key: string,
    options: IRequestOptions = {},
  ): Promise<IRecapResponse> {
    return (
      await this._client.http.request<IRecapResponse>({
        path: `/recap/${year}/view`,
        method: "POST",
        body: {
            type: "JSON",
            data: { key: key }
        },
        ...options,
      })
    ).data;
  }
}