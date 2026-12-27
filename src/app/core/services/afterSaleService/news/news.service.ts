import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { NewsGridItem } from '../../../../models/afterSaleService/news/newsGridItem';
import { UtilityService } from '../../others/utility/utility.service';

@Injectable({
  providedIn: 'root'
})
export class NewsService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.NEWS);
  }
  getNews = () => this.get<NewsGridItem[]>('GetAllItems');
  getAttachment = (id: number) => this.getWithParams<any>('GetAttachment', this.utilityService.getQueryParms({ id: id }));
  getItemDetail = (id: number) => this.getWithParams<any>('GetItemDetail', this.utilityService.getQueryParms({ id: id }));

}