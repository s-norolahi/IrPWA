import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { ProfileService } from '../../../../../core/services/profile/profile.service';
import { ProfileComplete } from '../../../../../models/documentation/profile-complete';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';

@Component({
  selector: 'app-complete-profile',
  standalone: false,
  templateUrl: './complete-profile.component.html',
  styleUrl: './complete-profile.component.scss'
})
export class CompleteProfileComponent implements OnInit {
  profile = signal<ProfileComplete | null>(null);
  confirmConfig: ButtonConfig = { label: 'تایید', class: 'SaveBtnTrackService' }
  @Output() confirmProfile = new EventEmitter<any>;
  constructor(private profileService: ProfileService) {
  }
  ngOnInit(): void {
    this.profileService.completeDetail().subscribe(result => this.profile.set(result));
  }
  confirmProfileInfo(){
    this.confirmProfile.emit();
  }
  get help(): string {
    return `درصورت مشاهده  هرگونه مغایرت بصورت مکتوب اطلاعات صحیح را به شماره--- ارسال کنید. 
    برای ویرایش آدرس شهر و استان از قسمت پروفایل اقدام نمایید.
`;
  }
}
