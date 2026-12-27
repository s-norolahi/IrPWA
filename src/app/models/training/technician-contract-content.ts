export interface TechnicianContractContent{
    year:number,
    header:string,
    footer:string,
    clauses:Clause[]
}
export interface Clause{
    clause:string
}