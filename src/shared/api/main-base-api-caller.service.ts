import { HttpClient, HttpParams } from '@angular/common/http';
import { BaseApiCaller } from './base-api-caller';
import { map, Observable } from 'rxjs';
import { GetPageableQuery } from './queries/get-pageable.query';
import { PageableDto } from '../dto/pageable.dto';
import { ResponseDto } from '../dto/response-dto';

export class MainBaseApiCaller<T> extends BaseApiCaller {
  constructor(protected override httpClient: HttpClient) {
    super(httpClient);
  }
  public setControllerPath(constrollerPath: string) {
    this.controllerPath = constrollerPath;
  }
  public getAll(): Observable<T> {
    return this.get<T>('').pipe(map((_) => _ as T));
  }
  public getItem(id: string): Observable<ResponseDto<T>> {
    return this.getById<ResponseDto<T>>(id);
  }

  public getPageableItems(query: GetPageableQuery) {
    const params = this.prepareParams(query);
    return this.get<PageableDto<T>>('pageable', { params });
  }
  public addItem(dto:T):Observable<ResponseDto<any>>{
    return this.post<ResponseDto<any>>('',dto);
  }
  protected prepareParams(data: any) {
    let result = new HttpParams();

    Object.keys(data).forEach((item) => {
      const value = data[item];
      if (value != null) {
        if (Array.isArray(value)) {
          value.forEach((v) => {
            result = result.append(item, v);
          });
        } else {
          result = result.set(item, value);
        }
      }
    });

    return result;
  }
}
