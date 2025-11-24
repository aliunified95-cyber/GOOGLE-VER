export type Language = 'ar' | 'en';

export type CallScenarioType = 'NEW_ORDER' | 'LINK_REMINDER';

export interface CustomerInfo {
    fullName: string;
    cpr: string;
    msisdn?: string;
    languagePreference: Language; // detected or chosen
}

export interface OrderType {
    kind:
    | 'NEW_LINE'
    | 'DEVICE_CASH'
    | 'DEVICE_INSTALLMENT_NEW_LINE'
    | 'DEVICE_INSTALLMENT_EXISTING_LINE'
    | 'GIFTCARD';
}

export interface PlanInfo {
    name: string;
    type: 'MOBILE' | 'FIBER';
    isNewLine: boolean;
    msisdn?: string;
}

export type CommitmentTenure = 12 | 18 | 24;

export type CommitmentType = 'INSTALLMENT' | 'SUBSIDY';

export interface CreditOption {
    id: string;
    tenure: CommitmentTenure;
    type: CommitmentType;
    monthly: number;
    advance: number;
    upfront: number;
    vat: number;
    total: number;
    isSelectedByCustomer: boolean;
    isEligible: boolean; // after credit-control check
}

export interface OrderDetails {
    orderId: string;
    orderType: OrderType;
    deviceName?: string;
    selectedPlan: PlanInfo;
    customerSelectedTenure?: CommitmentTenure;
    creditOptions: CreditOption[];
}

export type CallStatus =
    | 'NOT_STARTED'
    | 'IN_GREETING'
    | 'AUTHENTICATING'
    | 'CONFIRMING_ORDER'
    | 'CREDIT_CHECK'
    | 'PRESENTING_OPTIONS'
    | 'WAITING_CUSTOMER_DECISION'
    | 'SENDING_EKYC'
    | 'WAITING_EKYC_COMPLETION'
    | 'CALL_BACK_SCHEDULED'
    | 'ENDED';

export interface CallSession {
    id: string;
    scenario: CallScenarioType;
    customer: CustomerInfo;
    order: OrderDetails;
    status: CallStatus;
    createdAt: string;
    lastUpdateAt: string;
}

export interface ScriptMapping {
    id: string; // e.g. 'GREETING_AR_STANDARD'
    language: Language;
    category:
    | 'GREETING'
    | 'CONSENT'
    | 'CALLBACK'
    | 'AUTH_SUCCESS'
    | 'AUTH_MISMATCH'
    | 'ORDER_CONFIRM'
    | 'ORDER_CHANGE_ALLOWED'
    | 'ORDER_CHANGE_NOT_ALLOWED'
    | 'CREDIT_MATCH'
    | 'CREDIT_ALT'
    | 'CREDIT_APPROVAL_PENDING'
    | 'EKYC_SEND'
    | 'EKYC_REMINDER'
    | 'CLOSING'
    | 'CUSTOM';
    textTemplate: string; // with placeholders like {monthly_installment}
    recordingFile?: string; // '001.wav'
}
