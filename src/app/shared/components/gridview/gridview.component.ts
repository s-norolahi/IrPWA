import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-gridview',
  imports: [TableModule, CommonModule,ButtonModule,IconFieldModule],
  templateUrl: './gridview.component.html',
  styleUrl: './gridview.component.scss'
})
export class GridviewComponent {
  @Output() modalOpen = new EventEmitter<any>;
  @ViewChild('textInput') textInput!: TemplateRef<any>;
  @ViewChild('checkboxInput') checkboxInput!: TemplateRef<any>;
  @ViewChild('numberInput') numberInput!: TemplateRef<any>;
  @ViewChild('numberLabel') numberLabel!: TemplateRef<any>;
  @ViewChild('defaultTemplate') defaultTemplate!: TemplateRef<any>;
  @ViewChild('removeBtn') removeBtn!: TemplateRef<any>;
  @ViewChild('modalBtn') modalBtn!: TemplateRef<any>;
  @Output() inputChanged = new EventEmitter<any>;
  @Output() removeSelectedRow = new EventEmitter<any>;
  @Output() rowClickParent = new EventEmitter<any>;
  selectedRow:any;
  loading: boolean = true;
  showPaginator:boolean=false;
  defaultPageSize:number=10;
  @Input() setRowColor!:(item:any)=>any;
  @Input() list: any = [];
  @Input()  dataKey!:string ;
columns: GridColumn[] = [];
  onInputChange(event: Event, column: any, rowData: any) {
    
    const newValue = (event.target as HTMLInputElement).value;
    this.inputChanged.emit({ column, rowData, newValue });
  }
  onCheckboxChange(event: Event, column: any, rowData: any) {
    const newValue = (event.target as HTMLInputElement).checked;
    this.inputChanged.emit({ column, rowData, newValue });
  }
  removeRow(item:any){
    if(confirm('آیا مطمئن هستید؟'))
      this.removeSelectedRow.emit(item);
  }
  rowClick(item:any){
    this.rowClickParent.emit(item);
  }
  modalRow(item:any){
    // if(confirm('آیا مطمئن هستید؟'))
      this.modalOpen.emit(item);
  }
  getColor(item:any){
    return (this.setRowColor!=undefined)?this.setRowColor(item):'';
  }
  
  getTemplate(type: string) {

    switch (type) {
      case 'text':
        return this.textInput;
      case 'checkbox':
        return this.checkboxInput;
      case 'numberInput':
        return this.numberInput;
      case 'numberLabel':
        return this.numberLabel;
        case 'removeBtn':
          return this.removeBtn;
          case 'modalBtn':
            return this.modalBtn;
      default:
        return this.defaultTemplate;
    }
  }
}

export interface GridColumn {
  field: string;
  header: string;
  type?: 'text' | 'checkbox' | 'numberInput' | 'numberLabel' | 'modalBtn' |'removeBtn'| 'default';
  template?: any;
  isFilter?: boolean;
  width?:string;
  
}