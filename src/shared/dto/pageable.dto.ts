export class PageableDto<T> {
  result?: T[];
  total?: number;

  constructor(data?: T[], total?: number) {

      this.result = data;


      this.total = total;
    }
}

