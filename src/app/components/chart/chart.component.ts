import { Component, OnInit} from '@angular/core';
import { Chart } from 'angular-highcharts';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.scss'
})
export class ChartComponent implements OnInit{
  chart!: Chart;

  ngOnInit(): void {
    this.chart = new Chart({
      chart: {
        type: 'pie'
      },
      title: {
        text: 'Cars'
      },
      tooltip: {
        pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
      },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: 'pointer',
          dataLabels: {
            enabled: true,
            format: '<b>{point.name}</b>: {point.percentage:.1f} %'
          }
        }
      },
      series: [
        {
          type: 'pie',
          name: 'Share',
      data: [
       { name: 'Toyota', y: 4000 ,color:'#FF5672'},
       { name: 'Ford',   y: 2500 ,color:'#28A745'},
       { name: 'BMW',    y: 1500 , color: '#007BFF'},
       { name: 'Tesla',  y: 1000, color:'#FF5733'},
       { name: 'Other',  y: 800 ,color: '#FFC300'}
]
        }
      ]
    });
  }
}

