export interface ModifyStatus {    
    svcId: number;
    productID: number;
    model: string;
    serialNumber: string;
    outSerialNumber: string;
    warrantyTypeId?: number;
    technicianRemark: string;
    statusId: number;
    pendId: number;
    serviceTypeId: number;
}