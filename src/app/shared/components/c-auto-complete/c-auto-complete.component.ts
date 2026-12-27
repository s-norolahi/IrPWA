import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { ProductModelService } from '../../../core/services/afterSaleService/productModel/product-model.service';
import { debounceTime, of, Subject, switchMap } from 'rxjs';
@Component({
  selector: 'c-auto-complete',
  imports: [AutoCompleteModule, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './c-auto-complete.component.html',
  styleUrl: './c-auto-complete.component.scss'
})
export class CAutoCompleteComponent {
  @Input() above:boolean=false;
  @Input() controlName: string = '';
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() formGroup!: FormGroup;
  @Input() disabled: boolean = false;
  @Input() filteredList: any[] = [];
  @Input() getAutoCompleteItems!: (term: string) => any;
  @Input() selectedName: any = '';
  @Input() selectedCode: string = '';
  @Output() onSelectItem = new EventEmitter<any>;
  filterList(event: AutoCompleteCompleteEvent) {
    this.getAutoCompleteItems(event.query);
  }
  setSelectedItem(item: any) {
    console.log(item,' as item');
    this.selectedName = item.name;
    this.selectedCode = item.code;
    this.onSelectItem.emit(item);
  }
  onChange() {
    if (this.selectedCode == '')
      this.clearAc();
  }
  clearAc() {
    this.selectedCode = ''
    this.selectedName = { code: '', name: '' };
    this.onSelectItem.emit({ code: '', name: '' });
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log(changes, 'changes');
    if (!changes['selectedName'])
      this.selectedCode = '';
  }
  get errorMessage() {
    const control = this.formGroup.get(this.controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) {
        return `${this.label} اجباری است`;
      }
      if (control.errors?.['minlength']) {
        return `${this.label} حداقل${control?.errors?.['minlength'].requiredLength} کاراکتر`;
      }
    }
    return '';
  }
  get panelStyle(){
    return (!this.above)?'':'p-autocomplete-panel';
}
}
