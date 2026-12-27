import { Component, OnInit } from '@angular/core';
import { NewsService } from '../../../core/services/afterSaleService/news/news.service';
import { LoadingService } from '../../../core/services/others/loading/loading.service';
import { NewsGridItem, NewsGridItemDetail } from '../../../models/afterSaleService/news/newsGridItem';
import { UtilityService } from '../../../core/services/others/utility/utility.service';

@Component({
  selector: 'app-news',
  standalone: false,
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss'
})
export class NewsComponent implements OnInit {
  list: NewsGridItem[] = [];
  detail!:NewsGridItemDetail;
  showDetail:boolean=false;
  constructor(private newsService: NewsService, private loadingService: LoadingService,private utilityService:UtilityService) {

  }
  ngOnInit(): void {
    this.retriveNews();
  }
  retriveNews = () => {
    this.loadingService.show();
    this.newsService.getNews().subscribe((response) => {
      console.log(response, 'response');
      this.list = response;
      this.loadingService.hide();
    });
  }
  showMoreInfo=(id:number)=>this.newsService.getItemDetail(id).subscribe((response)=>{
    this.detail=response;this.showDetail=true;
    let finded=this.list.find(x=>x.id==id);
    if(finded)
      finded.unRead=false;
    
  });
  downloadAttachment = (id: number) => {
    this.newsService.getAttachment(id).subscribe({
      next: (result) => {
        this.utilityService.handleDownload(result.fileContents,result.contentType, 'document.pdf');
      },
      error: (err) => {
        console.error('Error downloading PDF:', err);
        // Handle error
      }
    });
  }


}
