import { environment } from "../../../environments/environment.development"
import { DropDownItem } from "../../models/shared/dropdownItem"
import { ContractData } from "../../modules/contract/contractData"

export const CHEQUECOUNTLIST: any[] = [
    { value: 1, label: 'یک' },
    { value: 3, label: 'سه' },
    { value: 5, label: 'پنج' },
    { value: 7, label: 'هفت' }

]

export const INTERVALLIST: any[] = [
    { value: 1, label: 'بلافاصله' },
    { value: 2, label: 'دو روز' },
    { value: 5, label: 'پنج روز' },
    { value: 10, label: 'ده روز' },
    { value: 15, label: 'پانزده روز' },
]
export const BANKLLISTTEST: any[] = [
    { value: 1, label: 'بانک ملی ایراد-استاد معین', codeShobe: '' },
    { value: 2, label: 'بانک تجارت', codeShobe: '' },
]
export const CASHPAYMENTTYPELIST: any[] = [
    { value: 1, label: 'شبا' },
    { value: 2, label: 'کارت به کارت' },
]
export const STATUSLIST: any[] = [
    { value: 1, label: 'باز' },
    { value: 2, label: 'درحال انجام' },
    { value: 3, label: 'معلق' },
    { value: 4, label: 'بسته' },
]
export const CHIMNEYTYPELIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'تک جداره' },
    { value: 2, label: 'دو جداره' },
    { value: 3, label: `تک جداره ${environment.appName}` },
    { value: 4, label: `دو جداره ${environment.appName}` },
]
export const CAPTYPELIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'آچ' },
    { value: 2, label: 'سیمانی' },
    { value: 3, label: 'فاقد کلاهک' },
    { value: 4, label: 'اگزور' },
]
export const USETYPELIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'مسکونی' },
    { value: 2, label: 'تجاری' },
    { value: 3, label: 'اداری' },
]
export const INSTALLPLACELIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'آشپزخانه' },
    { value: 2, label: 'بالکن' },
    { value: 3, label: 'سایر' },
]
export const PANELTYPELIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'رادیاتور پره ای' },
    { value: 2, label: 'رادیاتور پنلی' },
    { value: 3, label: 'داکت اسپیلت' },
    { value: 4, label: 'گرمایش از کف' },
    { value: 6, label: 'فاقد سیستم گرمایش ' },
]
export const VOUCHERSTATUSLIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'باز' },
    { value: 2, label: 'تایید' },
    { value: 3, label: 'ابطال' },

]
export const PAYTYPELIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'آنلاین' },
    { value: 2, label: 'نقدی' },
    { value: 3, label: 'کارت به کارت' },
    { value: 4, label: 'کارتخوان' },
    { value: 5, label: 'چک' },

]
export const VACATIONSTATUSLIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'باز' },
    { value: 2, label: 'تایید' },
    { value: 3, label: 'ابطال' },

]
export const PERSIANMONTHLIST: DropDownItem[] = [
    { value: 1, label: 'فروردین' },
    { value: 2, label: 'اردیبهشت' },
    { value: 3, label: 'خرداد' },
    { value: 4, label: 'تیر' },
    { value: 5, label: 'مرداد' },
    { value: 6, label: 'شهریور' },
    { value: 7, label: 'مهر' },
    { value: 8, label: 'آبان' },
    { value: 9, label: 'آذر' },
    { value: 10, label: 'دی' },
    { value: 11, label: 'بهمن' },
    { value: 12, label: 'اسفند' },
]
export const SHIRTSIZELIST: DropDownItem[] = [
    { label: '---', value: 0 },
    { value: 1, label: 'M' },
    { value: 2, label: 'L' },
    { value: 3, label: 'XL' },
    { value: 3, label: 'XXL' },

]

export const TRAINING_FILE_TYPE =
    [
        { label: '---', value: 0 },
        { label: 'عمومی', value: 1 },
        { label: 'فنی', value: 2 },
    ]


export const CONTRACT_DATA: ContractData = {
    contractNumber: '1405-001',
    contractDate: '1405/03/22',
    technicianName:'',
    companyAName: 'شرکت توسعه فناوری آریا',
    companyARegistrationNo: '123456',
    companyANationalId: '10101234567',
    companyARepresentative: 'علی رضایی',
    companyAPosition: 'مدیرعامل',
    companyAAddress: 'تهران',

    companyBName: 'شرکت نوآوران هوشمند',
    companyBRegistrationNo: '654321',
    companyBNationalId: '10107654321',
    companyBRepresentative: 'محمد احمدی',
    companyBPosition: 'رئیس هیئت مدیره',
    companyBAddress: 'تبریز',

    contractSubject: 'ارائه خدمات طراحی و توسعه سامانه نرم‌افزاری',

    startDate: '1405/04/01',
    endDate: '1406/04/01',

    contractAmount: '۵٬۰۰۰٬۰۰۰٬۰۰۰',
    paymentTerms:
        '۳۰٪ پیش‌پرداخت، ۴۰٪ پس از تحویل مرحله اول و ۳۰٪ پس از تحویل نهایی.',

    copiesCount: 2
}






