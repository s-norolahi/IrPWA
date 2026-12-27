import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { GridviewComponent } from '../../../shared/components/gridview/gridview.component';
import { PublicTrainingGridItemDto } from '../../../models/training/public-training';
import { ButtonConfig } from '../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DropDownItem } from '../../../models/shared/dropdownItem';
import { TRAINING_FILE_TYPE } from '../../../shared/constants/dropdownItems.constant';
import { TrainingService } from '../../../core/services/training/training.service';
import { UtilityService } from '../../../core/services/others/utility/utility.service';
import { LoadingService } from '../../../core/services/others/loading/loading.service';

@Component({
  selector: 'app-public-training-list',
  standalone: false,
  templateUrl: './public-training-list.component.html',
  styleUrl: './public-training-list.component.scss'
})
export class PublicTrainingListComponent implements OnInit {
  @ViewChild('grdMaster') grdMaster!: GridviewComponent;
  selectedItem!: PublicTrainingGridItemDto;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  backBtn: ButtonConfig = { label: 'بازگشت', theme: 'primary' }

  trainingList = signal<PublicTrainingGridItemDto[]>([]);
  loading: boolean = false;
  activeTab: boolean = false;
  searchForm!: FormGroup;
  videoUrl = signal<string | undefined>(undefined);
  fileTypeList: DropDownItem[] = TRAINING_FILE_TYPE;
  constructor(
    private mainService: TrainingService,
    private utilityService: UtilityService,
    private loadingService: LoadingService,
    private fb: FormBuilder
  ) { }
  ngOnInit(): void {

    this.initForm();
  }
  submitForm() {
    this.searchForm.markAllAsTouched();
    console.log(this.searchForm.value, 'form');
    this.retriveServiceList();
  }
  showTraining(item: PublicTrainingGridItemDto) {
    this.selectedItem = item;
    this.setViewd(this.selectedItem.id);
  }
  backToList() {    
    this.videoUrl.set(undefined);
  }
  private setViewd(id: number) {
    this.mainService.setViewd(id).subscribe({
      next: (data: any): void => {
        console.log(data);
        this.videoUrl.set(data.data);
      },
      error: (): void => { }
    });
  }
  private retriveServiceList() {
    this.searchForm.value;
    this.loading = true;
    this.mainService.gridItems(this.searchForm.value).subscribe(
      {
        next: (data: PublicTrainingGridItemDto[]): void => {
          this.loading = false;
          this.trainingList.set(data);
          this.activeTab = false;
        },
        error: (): void => { this.loading = false; }
      }
    )
  }
  private initForm() {
    this.searchForm = this.fb.group({
      title: [''],
      fileTypeId: [0],
    });
  }
}
