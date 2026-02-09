import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common'; // Important for pipes
import { IonHeader, IonToolbar, IonTitle,
        IonContent, IonList, IonItem, IonLabel,
        IonBadge, IonSkeletonText, IonIcon, IonButtons, IonButton,
        IonDatetime, IonDatetimeButton, IonModal} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { alertCircle, planet } from 'ionicons/icons';
import { RouterLink } from '@angular/router';

/*------------------ Providers ----------------------*/
import { AsteroidService,Asteroid }  from 'src/providers/providers';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonBadge,
    IonSkeletonText,
    IonIcon,
    IonButtons,
    IonButton,
    RouterLink,
    IonDatetime,
    IonDatetimeButton,
    IonModal
    ],
})
export class HomePage implements OnInit {

  // 1. Grab the modal from the HTML
  @ViewChild('dateModal') dateModal!: IonModal;

  private asteroidService = inject(AsteroidService);

  asteroids: Asteroid[] = [];
  isLoading = true;
  today = new Date();

  constructor() {
    addIcons({ alertCircle, planet });
  }

  ngOnInit() {
    this.loadData();
  }

  loadData(date: string = '') {
    this.isLoading = true;

    // 1. Calculate Date Range (Today Only for MVP)
    const startDate = this.asteroidService.getToday();
    console.log('start Date variable value OP :::', startDate);

    const endDate = startDate; // NASA API works best with small ranges

    // 2. Fetch
    this.asteroidService.getAsteroidInfo(date).subscribe({
      next: (data) => {

        console.log('data received at home page in get asteroids by passing start-date :::', data);

        // Sort by "Hazardous" asteroids first, then by size
        this.asteroids = data.sort((a, b) =>
          Number(b.is_potentially_hazardous_asteroid) - Number(a.is_potentially_hazardous_asteroid)
        );
        this.isLoading = false;

        // Update the display date if needed
        if(date) {
            this.today = new Date(date);
        }else{

        }

      },
      error: (err) => {
        console.error('NASA API Failed', err);
        this.isLoading = false;
      }
    });
  }


  // New method for the Date Picker
  updateDate(event: any) {

    const selectedDate = event.detail.value;
    console.log('selected date value from the modal :::', event.detail.value);

    // Ionic sends full ISO string, we just pass it to our service
    // Ensure we slice it to YYYY-MM-DD
    const formattedDate = selectedDate.split('T')[0];

    console.log('Time Traveling to:', formattedDate);

    this.loadData(formattedDate);

    // CLOSE THE MODAL immediately
    this.dateModal.dismiss();

  }

}
