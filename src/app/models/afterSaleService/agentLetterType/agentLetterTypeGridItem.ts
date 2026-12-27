export interface AgentLetterTypeGridItem{
    id:number,
    title:string,
    statusId:number,
    createdDate:string,
    modifiedDate:string,
    hasFile:boolean,
    tempFile:File|null,
    loading:boolean
}