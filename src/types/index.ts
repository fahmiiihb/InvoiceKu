export type InvoiceStatus = 'green' | 'yellow' | 'red'

export interface Invoice{
    id : number
    client : string
    amount : number
    status : InvoiceStatus
    statusLabel : string
}