import { Component, OnInit } from '@angular/core';
import {Chart, CategoryScale, LinearScale, LineElement, Title, Tooltip, Legend, LineController, PointElement} from 'chart.js';
import { StatisticAnalyseService } from '../services/statistic-analyse.service';
import {Dream} from "../models/dream-data";

type Month = 'January' | 'February' | 'March' | 'April' | 'May' | 'June' | 'July' | 'August' | 'September' | 'October' | 'November' | 'December';

@Component({
    selector: 'app-statistics',
    templateUrl: 'statistics.page.html',
    styleUrls: ['statistics.page.scss'],
    standalone: false
})
export class StatisticsPage implements OnInit {
  currentYear: number = new Date().getFullYear();
  selectedYear: number = this.currentYear;
  months: Month[] = [
    'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'
  ];
  selectedMonth: string = this.months[new Date().getMonth()];

  constructor(private statisticsService: StatisticAnalyseService) {}

  myChart!: Chart;

  ngOnInit(): void {
    Chart.register(CategoryScale, LinearScale, LineElement, Title, Tooltip, Legend, LineController, PointElement);
    this.initializeChart();
    this.updateChart(this.selectedMonth);
  }

  initializeChart(): void {
    const ctx = document.getElementById('myChart') as HTMLCanvasElement;
    this.myChart = new Chart(ctx.getContext('2d')!, {
      type: 'line',
      data: {
        labels: Array.from({ length: 31 }, (_, i) => i + 1),
        datasets: [
          {
            label: '😊/😢', // Positive/Negative
            data: [],
            backgroundColor: 'rgba(173,216,230,0.7)',
            borderColor: 'rgba(173,216,230,0.7)',
            borderWidth: 2
          },
          {
            label: '😴/🎨', // Boring/Creative
            data: [],
            backgroundColor: 'rgba(255,182,193,0.7)',
            borderColor: 'rgba(255,182,193,0.7)',
            borderWidth: 2
          },
          {
            label: '😐/💖', // Dry/Emotional
            data: [],
            backgroundColor: 'rgba(144,238,144,0.7)',
            borderColor: 'rgba(144,238,144,0.7)',
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: 10,
        },
        scales: {
          x: {
            type: 'linear',
            beginAtZero: true,
            reverse: true,
            max: 10,
            title: {
              display: true,
              text: 'Value'
            },
            ticks: {
              font: {
                size: 14,
              },
            },
          },
          y: {
            type: 'category',
            position: 'right',
            title: {
              display: true,
              text: 'Day'
            },
            ticks: {
              font: {
                size: 14,
              },
            },
            reverse: true
          },
        },
        plugins: {
          legend: {
            labels: {
              font: {
                size: 16,
              },
            },
          },
        },
      }
    });
  }


  changeYear(direction: number): void {
    this.selectedYear += direction;
    if (this.selectedYear > this.currentYear) {
      this.selectedYear = this.currentYear;
    }
    this.updateChart(this.selectedMonth);
  }

  async updateChart(month: string): Promise<void> {
    this.selectedMonth = month;

    this.statisticsService.getDreamsForMonth(this.selectedYear, month).subscribe((dreams: Dream[] | undefined) => {
      if (!dreams) {
        dreams = [];
      }
      const typedDreams = dreams as Dream[];

      console.log('Retrieved dreams:', typedDreams);

      const daysInMonth = this.getDaysInMonth(this.selectedYear, month);
      const positiveNegativeData = Array(daysInMonth).fill(0);
      const creativeBoringData = Array(daysInMonth).fill(0);
      const emotionalDryData = Array(daysInMonth).fill(0);

      typedDreams.forEach((dream: Dream) => {
        const dreamDate = dream.date ? new Date(dream.date) : new Date();
        const day = dreamDate.getDate() - 1;

        positiveNegativeData[day] = dream.scales?.positiveNegative || 0;
        creativeBoringData[day] = dream.scales?.creativeBoring || 0;
        emotionalDryData[day] = dream.scales?.emotionalDry || 0;
      });

      console.log('Positive/Negative data:', positiveNegativeData);
      console.log('Creative/Boring data:', creativeBoringData);
      console.log('Emotional/Dry data:', emotionalDryData);

      this.myChart.data.labels = Array.from({ length: daysInMonth }, (_, i) => i + 1);
      this.myChart.data.datasets[0].data = positiveNegativeData.map((val, index) => ({ x: val, y: index + 1 }));
      this.myChart.data.datasets[1].data = creativeBoringData.map((val, index) => ({ x: val, y: index + 1 }));
      this.myChart.data.datasets[2].data = emotionalDryData.map((val, index) => ({ x: val, y: index + 1 }));

      this.myChart.update();
    });


  }

  getDaysInMonth(year: number, month: string): number {
    const months: { [key: string]: number } = {
      'January': 31,
      'February': this.isLeapYear(year) ? 29 : 28,
      'March': 31,
      'April': 30,
      'May': 31,
      'June': 30,
      'July': 31,
      'August': 31,
      'September': 30,
      'October': 31,
      'November': 30,
      'December': 31
    };

    return months[month as keyof typeof months] || 31;
  }

  isLeapYear(year: number): boolean {
    return ((year % 4 === 0) && (year % 100 !== 0)) || (year % 400 === 0);
  }
}
