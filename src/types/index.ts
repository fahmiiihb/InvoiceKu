export type InvoiceStatus = 'green' | 'yellow' | 'red'

export interface Invoice{
    id : string
    client : string
    amount : number
    status : InvoiceStatus
    statusLabel : string
}