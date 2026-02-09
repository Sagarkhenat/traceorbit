import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonIcon,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardContent,
  IonSpinner
} from '@ionic/angular/standalone';
import { DecimalPipe } from '@angular/common';

import { AsteroidService,Asteroid } from 'src/providers/providers';
import { addIcons } from 'ionicons'; // To register icons
import { alertCircle, shieldCheckmark } from 'ionicons/icons'

@Component({
  selector: 'app-asteroid-details',
  templateUrl: './asteroid-details.page.html',
  styleUrls: ['./asteroid-details.page.scss'],
  standalone:true,
  imports:[CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonIcon,
    IonBadge,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardSubtitle,
    IonCardContent,
    IonSpinner,DecimalPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AsteroidDetailsPage implements OnInit {
  showAsteroid: any; // Ideally, use your 'Asteroid' interface here

  constructor(private route: ActivatedRoute,private router: Router,private asteroidService: AsteroidService) {

    addIcons({ alertCircle, shieldCheckmark });
  }

  ngOnInit() {

    // Get the ID from the URL (e.g. '354243')
    const id = this.route.snapshot.paramMap.get('id');
    console.log('Received id value in asteroid details page :::', id);

    if (id) {
      // 2. Ask the service for the data
      this.showAsteroid = this.asteroidService.getAsteroidById(id);

      console.log('After receiving id value, the variable gets updated as :::', this.showAsteroid);

      // 3. Safety Check: If data isn't found (e.g., page refresh), go back home
      if (!this.showAsteroid) {
        console.warn('Asteroid not found in cache. Redirecting...');
        this.router.navigate(['/home']);
      }else{

      }

    }else{

    }

    // Mocking the data fetch for now.
    // In real app: this.showAsteroid = this.asteroidService.getAsteroidById(id);
  }
}
