export class GetPageableQuery{

    constructor(query:GetPageableQuery) {
        this.pageNumber = query.pageNumber;
        this.pageSize = query.pageSize;
    }

    pageNumber: number;
    pageSize: number;
}