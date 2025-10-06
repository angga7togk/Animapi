import { Provider } from "..";
import {
  SearchOptions,
  SearchResult,
  Anime,
  Genre,
  Stream,
  ProviderOptions,
} from "../index.types";

export class Samehadaku extends Provider {
  constructor(options?: ProviderOptions) {
    super("otakudesu", {
      baseUrl: "https://v1.samehadaku.how",
      cache: true,
      ...options,
    });
  }

  async search(options?: SearchOptions): Promise<SearchResult> {
    const {
      keyword,
      status,
      type,
      sort,
      genres,
      page = 1,
    } = options?.filter || {};
    const slugs: string[] = [];
    const res = await this.api.get(`/daftar-anime-2/page/${page}/`, {
      params: {
        title: keyword,
        status:
          status === "ONGOING"
            ? "Currently+Airing"
            : status === "FINISHED"
            ? "Finished+Airing"
            : undefined,
        type,
        order: sort,
        "genre[]": genres,
      },
    });
    const $ = this.cheerio.load(res.data);

    $("#content main .relat article .animposx a").each((_, el) => {
      const slug = $(el)
        .attr("href")
        ?.split("/anime/")[1]
        .replace("/", "")
        .trim();
        console.log(slug)
      if (slug) slugs.push(slug);
    });
    // ambil teks "Page 2 of 21"
    const pageText = $(".pagination span").first().text().trim();

    // regex buat ambil angka
    const match = pageText.match(/Page\s+(\d+)\s+of\s+(\d+)/);

    let hasNext = false;
    if (match) {
      const currentPage = parseInt(match[1], 10);
      const totalPages = parseInt(match[2], 10);
      hasNext = currentPage < totalPages;
    }
    return {
      hasNext,
      animes: [],
    };
  }
  detail(slug: string): Promise<Anime | undefined> {
    throw new Error("Method not implemented.");
  }
  genres(): Promise<Genre[]> {
    throw new Error("Method not implemented.");
  }
  streams(slug: string): Promise<Stream[]> {
    throw new Error("Method not implemented.");
  }
}
