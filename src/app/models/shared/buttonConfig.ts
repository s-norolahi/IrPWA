export interface ButtonConfig{
    label:string,
    class?:string,
    theme?:"success" | "info" | "warning" | "danger" | "help" | "primary" | "secondary" | "contrast" | null | undefined,
    icon?:string|undefined
}