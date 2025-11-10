export class ResponseDto<T> {
  code!: number;
  isError!: boolean;
  errors!: string[];
  result!: T;
  content!: T;
}
