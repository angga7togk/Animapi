import axios, { AxiosInstance } from "axios";
import { Cache } from "../cache";
import { Agent } from "node:https";
import {
  Anime,
  Genre,
  ProviderOptions,
  SearchOptions,
  SearchResult,
  Stream,
} from "./index.types";
import * as cheerio from "cheerio";
import pLimit, { LimitFunction } from "p-limit";

export abstract class Provider {
  protected cache: Cache;
  protected api: AxiosInstance;
  protected cheerio: typeof cheerio;
  protected limit: LimitFunction;
  protected baseUrl: string;

  constructor(public readonly name: string, public options: ProviderOptions) {
    this.baseUrl = options?.baseUrl || "";
    this.cache = new Cache(".animapi/cache/animasu.db");

    this.api = axios.create({
      baseURL: this.baseUrl,

    });

    this.cheerio = cheerio;
    this.limit = pLimit(3);
  }

  abstract search(options?: SearchOptions): Promise<SearchResult>;
  abstract detail(slug: string): Promise<Anime | undefined>;
  abstract genres(): Promise<Genre[]>;
  abstract streams(slug: string): Promise<Stream[]>;
}
