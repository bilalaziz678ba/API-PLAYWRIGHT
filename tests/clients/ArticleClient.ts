import { BaseClient } from './BaseClient';
import type { Article } from '../Schemas/article.schema';

export class ArticleClient extends BaseClient {
  private token?: string;

  /** Token is sent as a cookie on update and delete calls. */
  withToken(token: string) {
    this.token = token;
    return this;
  }

  private authHeader(): Record<string, string> {
    return this.token ? { Cookie: `token=${this.token}` } : {};
  }

  list(filters: Partial<Record<'firstname' | 'lastname' | 'checkin' | 'checkout', string>> = {}) {
    const query = new URLSearchParams(filters).toString();
    return this.send('get', `/booking${query ? `?${query}` : ''}`);
  }

  get(id: number) {
    return this.send('get', `/booking/${id}`);
  }

  create(booking: Partial<Article> | Record<string, unknown>) {
    return this.send('post', '/booking', { data: booking });
  }

  update(id: number, booking: Article) {
    return this.send('put', `/booking/${id}`, { data: booking, headers: this.authHeader() });
  }

  partialUpdate(id: number, fields: Partial<Article>) {
    return this.send('patch', `/booking/${id}`, { data: fields, headers: this.authHeader() });
  }

  delete(id: number) {
    return this.send('delete', `/booking/${id}`, { headers: this.authHeader() });
  }
}
