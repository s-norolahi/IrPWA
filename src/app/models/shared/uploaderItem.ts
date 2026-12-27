export interface UploaderItem{
    title:string,
    titleId:number,
    hasFile:boolean,  
    file?:File|null;  
    enableDelete?:boolean,
    isrequired?:boolean, 
  }
