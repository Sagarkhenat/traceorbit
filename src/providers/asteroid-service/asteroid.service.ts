import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';

// Define Types (The "Shape" of Space Data)
export interface Asteroid {
  id: string;
  name: string;
  is_potentially_hazardous_asteroid: boolean;
  absolute_magnitude_h: number; // Brightness
  close_approach_data: {
    close_approach_date: string;
    relative_velocity: {
      kilometers_per_hour: string;
    };
    miss_distance: {
      kilometers: string;
      lunar: string;
    };
  }[];
  estimated_diameter: {
    meters: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
  };
}

// The raw response from NASA (Date -> Array of Asteroids)
interface NeoFeedResponse {
  element_count: number;
  near_earth_objects: {
    [date: string]: Asteroid[];
  };
}

@Injectable({
  providedIn: 'root'
})

export class AsteroidService {
  private http = inject(HttpClient);
  private asteroidCache: any[] = [];

  // Add this helper at the top of the file or inside the class
  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0]; // Returns 'YYYY-MM-DD'
  }

  // --- The Main Function ---
  getAsteroidInfo(date: string = ''): Observable<Asteroid[]> {

    // If no date provided, use Today
    const targetDate = date ? date : this.formatDate(new Date());

    // Update URL to use the targetDate for BOTH start and end
    // (We only want 1 day of data at a time for this view)
    const url = `${environment.baseUrl}/feed?start_date=${targetDate}&end_date=${targetDate}&api_key=${environment.nasaApiKey}`


    return this.http.get<NeoFeedResponse>(url).pipe(

      // Transform the messy "Date Map" into a clean List of Asteroids
      map((response: any) => {
        console.log('response mapping OP value :::', response);

        // IMPORTANT: Update the cache so the Details page works for this new date!

        const data = response.near_earth_objects;
        console.log('data variable OP in get asteroids function :::', data);

        //let allAsteroids: Asteroid[] = [];

        const allAsteroids = Object.values(response.near_earth_objects)
        .reduce((acc: any[], val: any) => acc.concat(val), []);

        // Loop through each date key (e.g., "2023-10-05") and merge the arrays
        // Object.keys(data).forEach(date => {
        //   allAsteroids = [...allAsteroids, ...data[date]];
        // });

        this.asteroidCache = allAsteroids;

        // Optional: Sort by closest approach date?
        return allAsteroids;
      })
    );
  }


  getAsteroidById(id: string) {
    // 1. Try to find it in our local cache first (fastest)
    const cached = this.asteroidCache.find(a => a.id === id);
    if (cached) return cached;

    // 2. Fallback: If page refreshed and cache is empty, you might need
    // to return null or fetch strictly that ID from NASA (Advanced step)
    return null;
}


  // --- Get Today's Date in "YYYY-MM-DD" ---
  getToday(): string {
    return new Date().toISOString().split('T')[0];
  }
}
