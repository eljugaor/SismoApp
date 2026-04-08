import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Earthquake {
  properties: {
    mag: number;
    place: string;
    time: number;
    updated: number;
    tz: number;
    url: string;
    detail: string;
    felt: number | null;
    cdi: number | null;
    mmi: number | null;
    alert: string | null;
    status: string;
    tsunami: number;
    sig: number;
    net: string;
    code: string;
    ids: string;
    sources: string;
    types: string;
    nst: number | null;
    dmin: number | null;
    rms: number;
    gap: number | null;
    magType: string;
    type: string;
    title: string;
  };
  geometry: {
    type: string;
    coordinates: [number, number, number];
  };
  id: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  earthquakes: Earthquake[] = [];
  loading = false;
  error = '';

  startDate = '';
  endDate = '';
  minMag: number | null = null;
  maxMag: number | null = null;
  city = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
  }

  getLatest5() {
    this.loading = true;
    this.error = '';
    const url = 'https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=5';
    this.http.get<{ features: Earthquake[] }>(url).subscribe({
      next: (data) => {
        this.earthquakes = data.features;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error fetching data';
        this.loading = false;
      }
    });
  }

  getByDates(startDate: string, endDate: string) {
    this.loading = true;
    this.error = '';
    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${startDate}&endtime=${endDate}`;
    this.http.get<{ features: Earthquake[] }>(url).subscribe({
      next: (data) => {
        this.earthquakes = data.features;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error fetching data';
        this.loading = false;
      }
    });
  }

  getByMagnitude(minMag: number | null, maxMag: number | null) {
    if (minMag === null || maxMag === null) {
      this.error = 'Por favor ingrese magnitud mínima y máxima';
      return;
    }
    this.loading = true;
    this.error = '';
    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minmagnitude=${minMag}&maxmagnitude=${maxMag}`;
    this.http.get<{ features: Earthquake[] }>(url).subscribe({
      next: (data) => {
        this.earthquakes = data.features;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error fetching data';
        this.loading = false;
      }
    });
  }

  getByCity(city: string) {
    this.loading = true;
    this.error = '';
    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson`;
    this.http.get<{ features: Earthquake[] }>(url).subscribe({
      next: (data) => {
        this.earthquakes = data.features.filter((eq: any) => eq.properties.place.toLowerCase().includes(city.toLowerCase()));
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error fetching data';
        this.loading = false;
      }
    });
  }
}
