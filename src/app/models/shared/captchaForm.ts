import { AbstractControl } from "@angular/forms";

export interface CaptchaForm {
  DNTCaptchaInputText: AbstractControl<string>;
  DNTCaptchaText: AbstractControl<string>;
  DNTCaptchaToken: AbstractControl<string>;
  }