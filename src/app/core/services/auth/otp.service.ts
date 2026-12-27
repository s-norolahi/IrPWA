import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OtpService {

  // constructor() { this.initialzeOtp1()}
  // initialzeOtp1(){
  //   if ('OTPCredential' in window) {
  //   window.addEventListener('DOMContentLoaded', e => {      
  //     const ac = new AbortController();
  //     const options = {
  //       signal: ac.signal,
  //       otp: { transport:['sms'] },
  //     };
  //     navigator.credentials.get(options).then(otp => {       
  //       alert('dddd');        
  //     }).catch(err => {
  //       console.log(err);
  //     });
  //   });
  // }
  // }
  // initializeOtp() {
    
  //   if ('OTPCredential' in window) {
  //     alert('');
  //     const ac = new AbortController();
  //     const options = {
  //       signal: ac.signal,
  //       otp: { transport:['sms'] },
  //     };

  //     navigator.credentials
  //       .get(options)
  //       .then((otp) => {
  //         if (otp) {
  //           //const o=<any>(otp);
  //           // OTP received, alert it
  //           alert(`Received OTP:`);
  //           // Do something with the OTP (e.g., validate it)
  //         }
  //       })
  //       .catch((err) => {
  //         alert('Error retrieving OTP'+ err);
  //       });
  //   }
  // }
  // private setupOtpReceiver() {  
  //   if ('OTPCredential' in window) {  
  //     window.addEventListener('otpreceive', (event: Event) => {  
  //       const otpMessage = (event as any).data; // Capture the OTP message  
  //       console.log('OTP received:', otpMessage);  
  //       alert(otpMessage);
  //       // Extract the OTP from the message if necessary  
  //       const otp = this.extractOTP(otpMessage);  
  //       if (otp) {  
  //         // Handle the OTP (e.g., autofill the input field)  

  //       }  
  //     });  
  //   } else {  
  //     alert('Web OTP API not supported in this browser.');  
  //   }  
  // }  

  // private extractOTP(message: string): string | null {  
  //   const otpRegex = /otp:\s*(\d{6})/; // Adjust regex based on your OTP format  
  //   const match = message.match(otpRegex);  
  //   return match ? match[1] : null;  
  // } 



  constructor() { 
    this.initializeOtp();
  }

  private initializeOtp() {
    if ('OTPCredential' in window) {
      const ac = new AbortController();
      const options = {
        signal: ac.signal,
        otp: { transport: ['sms'] },
      };

      navigator.credentials.get(options)
        .then((otp) => {
      
          if (otp) {
            const otpMessage = (event as any).data; 
            //alert(`Received OTP: ${otpMessage.code}`); // نمایش OTP
          }
        })
        .catch((err) => {
          alert('Error retrieving OTP: ' + err);
        });

      // اضافه کردن رویداد otpreceive
      this.setupOtpReceiver();
    } else {
      alert('Web OTP API not supported in this browser.');
    }
  }

  private setupOtpReceiver() {  
    if ('OTPCredential' in window) {  
      window.addEventListener('otpreceive', (event: Event) => {  
        const otpMessage = (event as any).data; // دریافت پیام OTP
        console.log('OTP received:', otpMessage);  
        alert(otpMessage); // نمایش پیام OTP
        
        const otp = this.extractOTP(otpMessage);  
        if (otp) {  
          // مدیریت OTP (مثلاً پر کردن خودکار فیلد ورودی)  
          this.fillOtpInputs(otp); // پر کردن فیلد ورودی با OTP
        }  
      });  
    }
  }  


  private fillOtpInputs(otp: string) {
    const inputs = document.querySelectorAll('.code-input');

    otp.split('').forEach((digit, index) => {
        if (inputs[index]) {
            (inputs[index] as HTMLInputElement).value = digit;
            // ایجاد رویداد input برای بروزرسانی
            (inputs[index] as HTMLInputElement).dispatchEvent(new Event('input'));
        }
    });

    // تمرکز روی اولین ورودی
    if (inputs[4]) {
        (inputs[4] as HTMLInputElement).focus();
    }
}
 

  private extractOTP(message: string): string | null {  
    const otpRegex = /otp:\s*(\d{4})/; // تنظیم regex بر اساس فرمت OTP
    const match = message.match(otpRegex);  
    return match ? match[1] : null;  
  }




}

