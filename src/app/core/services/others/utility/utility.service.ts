import { Injectable } from '@angular/core';
import { GridviewComponent } from '../../../../shared/components/gridview/gridview.component';
import { Jalali } from 'jalali-ts';
import { HttpGetParam } from '../../../../models/shared/httpGetParam';
import { AbstractControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';
export type ReadOnlyObject = Readonly<{ [key: string]: any }>;
@Injectable({
  providedIn: 'root'
})
export class UtilityService {


  removeItemBy<T>(list: T[], expression: (item: T) => boolean): T | undefined {
    const index = list.findIndex(expression);
    if (index !== -1) {
      const [removedItem] = list.splice(index, 1);
      return removedItem;
    }
    return undefined;
  }
  configGridAfterLoadData(grd: GridviewComponent, pageSize: number = 5) {
    grd.loading = false;
    grd.showPaginator = true;
    grd.defaultPageSize = pageSize;
  }
  sumColumn<T>(list: T[], column: keyof T): number {
    return list.reduce((sum, item) => sum + (item[column] as unknown as number), 0);
  }
  cloneReadonlyObject(obj: any): ReadOnlyObject {
    const cloned: ReadOnlyObject = obj;
    return cloned;
  }
  gregurianDate(date: string) {
    debugger;
    const c = Jalali.parse(date);
    return Jalali.parse(date).date;
  }
  gregurianDateShort(date: string) {
    const day = Jalali.parse(date).date;
    const e = new Date(day.setDate(day.getDate() + 1));
    return e.toISOString();
  }
  gregurianDateShortNew(date: string) {
    return new Date(this.gregurianDateShort(date));
  }
   getCurrentYear(): string {
    const jalali = Jalali.parse(new Date().toString());
    return jalali.toString().substring(0, 4)
  }
  getPrevMonth(date: string): string {
    const jalali = Jalali.parse(date);
    return jalali.add(-1, 'month').toString().substring(0, 10)
  }
  getPrevYear(date: string): string {
    const jalali = Jalali.parse(date);
    return jalali.add(-12, 'month').toString().substring(0, 10)
  }
  removeItemFromArray(list: any[], index: number) {
    list.splice(index, 1);
  }
  getQueryParms(obj: object) {
    const parameters: HttpGetParam[] = [];
    Object.entries(obj).forEach(element => parameters.push({ key: element[0], value: element[1].toString() }));
    return parameters;

  }

  convertModelToFormData(obj: any): FormData {
    const formData = new FormData();
    Object.keys(obj).forEach(key => {
      console.log(`${key}: ${obj[key]}`);
      formData.append(key, obj[key]);
    });
    return formData;
  }
  getDistinctPropertyValues<T, K extends keyof T>(array: T[], property: K): T[K][] {
    const seen = new Set<T[K]>();
    array.forEach(item => seen.add(item[property]));
    return Array.from(seen); /*convert the Set back to an array using Array.from and return it.*/
  }
  fillForm(form: FormGroup, item: any) {
    Object.entries(item).forEach(([key, value]) => {
      //console.log(`${key}: ${value}`);
      form.get(key)?.setValue(value);
    });
    return form;
  }
  setValidation(control: AbstractControl | null, validations: ValidatorFn | ValidatorFn[]) {
    control?.setValidators(validations);
    control?.updateValueAndValidity();
  }
  clearValidation(control: AbstractControl | null) {
    control?.clearValidators();
    control?.updateValueAndValidity();
  }

  showImage(fileContents: any) {
    const newTab = window.open();
    if (newTab)
      newTab.document.body.innerHTML = `<img src="data:image/png;base64,${fileContents}" width="80%" height="80%">`;
  }
showImage1(fileContents: string, newTab: Window) {
  try {
    const blob = this.base64ToBlob(fileContents);
    const imageUrl = URL.createObjectURL(blob);

    newTab.location.replace(imageUrl);

    newTab.addEventListener('pagehide', () => {
      URL.revokeObjectURL(imageUrl);
    }, { once: true });

  } catch (error) {
    alert('Image preview failed:');
    newTab.close();
    console.error('Image preview failed:', error);
  }
}

base64ToBlob(base64: string, mimeType = 'image/png'): Blob {
  const cleanBase64 = base64.replace(
    /^data:image\/\w+;base64,/,
    ''
  );

  const binary = atob(cleanBase64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return new Blob([bytes.buffer], { type: mimeType });
}
  handleDownload(base64Data: string, contentType: string, fileName: string) {
    // Split the base64 string in data and content

    const fileType = contentType
    const base64Content = base64Data;

    // Convert base64 to byte array
    const byteCharacters = atob(base64Content);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += 512) {
      const slice = byteCharacters.slice(offset, offset + 512);
      const byteNumbers = new Array(slice.length);

      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }

    // Create blob and download
    const blob = new Blob(byteArrays, { type: fileType });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();

    // Cleanup
    window.URL.revokeObjectURL(url);
    link.remove();
  }

}

