import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { map, Observable} from 'rxjs';
import { ResponseDto } from '../dto/response-dto';
import { env } from '../../environment/environment';

export interface HttpOptions {
  headers?:
    | HttpHeaders
    | {
        [header: string]: string | string[];
      };
  observe?: 'body';
  params?:
    | HttpParams
    | {
        [param: string]: string | string[];
      };
  reportProgress?: boolean;
  responseType?: 'json';
  withCredentials?: boolean;
  body?: any;
}

export abstract class BaseApiCaller {
  protected controllerPath: string | any;

  constructor(protected httpClient: HttpClient) {}

  protected get<T>(path: string, options?: HttpOptions): Observable<T | any> {
    return this.httpClient
      .get<ResponseDto<T>>(this.getFullPath(path), options)
      .pipe(
        map((_) => _.content)
      );
  }
  protected getById<T>(
    path: string,
    options?: HttpOptions
  ): Observable<T|any> {
    return this.httpClient
      .get<ResponseDto<T>>(this.getFullPath(path), options)
      .pipe(
        map((_) => _)
      );
  }
  protected post<T>(path: string, body: any): Observable<ResponseDto<T>> {
    return this.httpClient.post<ResponseDto<T>>(this.getFullPath(path), body);
  }
  protected put<T>(path: string, body?: any): Observable<ResponseDto<T>> {
    return this.httpClient.put<ResponseDto<T>>(this.getFullPath(path), body);
  }

  protected getFullPath(path: string) {
    return env.apiRoot + '/api/' + this.controllerPath + '/' + path;
  }
}
