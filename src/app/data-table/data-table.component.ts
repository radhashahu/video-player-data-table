import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as Highcharts from 'highcharts';

export interface DayData {
    dayOfWeek: string;
    visistorCounts: number;
    hours: HourData[];
}

export interface HourData {
    hour: string;
    visitorCounts: number;
}

export type ViewType = 'table' | 'line' | 'column' | 'pie';

@Component({
    selector: 'app-data-table',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './data-table.component.html',
    styleUrls: ['./data-table.component.css']
})
export class DataTableComponent implements OnInit, AfterViewInit {
    @ViewChild('chartContainer', { static: false }) chartContainer!: ElementRef;
    @Output() navigateToVideo = new EventEmitter<void>();

    rawData: DayData[] = [

        {
            "dayOfWeek": "Sunday",
            "visistorCounts": 1249,
            "hours": [
                {
                    "hour": "09:00:00",
                    "visitorCounts": 38
                },
                {
                    "hour": "10:00:00",
                    "visitorCounts": 98
                },
                {
                    "hour": "11:00:00",
                    "visitorCounts": 129
                },
                {
                    "hour": "12:00:00",
                    "visitorCounts": 157
                },
                {
                    "hour": "13:00:00",
                    "visitorCounts": 164
                },
                {
                    "hour": "14:00:00",
                    "visitorCounts": 144
                },
                {
                    "hour": "15:00:00",
                    "visitorCounts": 145
                },
                {
                    "hour": "16:00:00",
                    "visitorCounts": 130
                },
                {
                    "hour": "17:00:00",
                    "visitorCounts": 98
                },
                {
                    "hour": "18:00:00",
                    "visitorCounts": 71
                },
                {
                    "hour": "19:00:00",
                    "visitorCounts": 49
                },
                {
                    "hour": "20:00:00",
                    "visitorCounts": 21
                },
                {
                    "hour": "21:00:00",
                    "visitorCounts": 6
                }
            ]
        },
        {
            "dayOfWeek": "Monday",
            "visistorCounts": 893,
            "hours": [
                {
                    "hour": "09:00:00",
                    "visitorCounts": 46
                },
                {
                    "hour": "10:00:00",
                    "visitorCounts": 67
                },
                {
                    "hour": "11:00:00",
                    "visitorCounts": 78
                },
                {
                    "hour": "12:00:00",
                    "visitorCounts": 97
                },
                {
                    "hour": "13:00:00",
                    "visitorCounts": 95
                },
                {
                    "hour": "14:00:00",
                    "visitorCounts": 84
                },
                {
                    "hour": "15:00:00",
                    "visitorCounts": 97
                },
                {
                    "hour": "16:00:00",
                    "visitorCounts": 90
                },
                {
                    "hour": "17:00:00",
                    "visitorCounts": 83
                },
                {
                    "hour": "18:00:00",
                    "visitorCounts": 70
                },
                {
                    "hour": "19:00:00",
                    "visitorCounts": 53
                },
                {
                    "hour": "20:00:00",
                    "visitorCounts": 29
                },
                {
                    "hour": "21:00:00",
                    "visitorCounts": 6
                }
            ]
        },
        {
            "dayOfWeek": "Tuesday",
            "visistorCounts": 977,
            "hours": [
                {
                    "hour": "09:00:00",
                    "visitorCounts": 48
                },
                {
                    "hour": "10:00:00",
                    "visitorCounts": 76
                },
                {
                    "hour": "11:00:00",
                    "visitorCounts": 92
                },
                {
                    "hour": "12:00:00",
                    "visitorCounts": 104
                },
                {
                    "hour": "13:00:00",
                    "visitorCounts": 111
                },
                {
                    "hour": "14:00:00",
                    "visitorCounts": 96
                },
                {
                    "hour": "15:00:00",
                    "visitorCounts": 103
                },
                {
                    "hour": "16:00:00",
                    "visitorCounts": 92
                },
                {
                    "hour": "17:00:00",
                    "visitorCounts": 91
                },
                {
                    "hour": "18:00:00",
                    "visitorCounts": 74
                },
                {
                    "hour": "19:00:00",
                    "visitorCounts": 55
                },
                {
                    "hour": "20:00:00",
                    "visitorCounts": 30
                },
                {
                    "hour": "21:00:00",
                    "visitorCounts": 7
                }
            ]
        },
        {
            "dayOfWeek": "Wednesday",
            "visistorCounts": 980,
            "hours": [
                {
                    "hour": "09:00:00",
                    "visitorCounts": 41
                },
                {
                    "hour": "10:00:00",
                    "visitorCounts": 76
                },
                {
                    "hour": "11:00:00",
                    "visitorCounts": 96
                },
                {
                    "hour": "12:00:00",
                    "visitorCounts": 89
                },
                {
                    "hour": "13:00:00",
                    "visitorCounts": 104
                },
                {
                    "hour": "14:00:00",
                    "visitorCounts": 90
                },
                {
                    "hour": "15:00:00",
                    "visitorCounts": 101
                },
                {
                    "hour": "16:00:00",
                    "visitorCounts": 98
                },
                {
                    "hour": "17:00:00",
                    "visitorCounts": 88
                },
                {
                    "hour": "18:00:00",
                    "visitorCounts": 91
                },
                {
                    "hour": "19:00:00",
                    "visitorCounts": 66
                },
                {
                    "hour": "20:00:00",
                    "visitorCounts": 33
                },
                {
                    "hour": "21:00:00",
                    "visitorCounts": 7
                }
            ]
        },
        {
            "dayOfWeek": "Thursday",
            "visistorCounts": 1080,
            "hours": [
                {
                    "hour": "09:00:00",
                    "visitorCounts": 39
                },
                {
                    "hour": "10:00:00",
                    "visitorCounts": 81
                },
                {
                    "hour": "11:00:00",
                    "visitorCounts": 106
                },
                {
                    "hour": "12:00:00",
                    "visitorCounts": 114
                },
                {
                    "hour": "13:00:00",
                    "visitorCounts": 112
                },
                {
                    "hour": "14:00:00",
                    "visitorCounts": 113
                },
                {
                    "hour": "15:00:00",
                    "visitorCounts": 106
                },
                {
                    "hour": "16:00:00",
                    "visitorCounts": 112
                },
                {
                    "hour": "17:00:00",
                    "visitorCounts": 89
                },
                {
                    "hour": "18:00:00",
                    "visitorCounts": 89
                },
                {
                    "hour": "19:00:00",
                    "visitorCounts": 72
                },
                {
                    "hour": "20:00:00",
                    "visitorCounts": 34
                },
                {
                    "hour": "21:00:00",
                    "visitorCounts": 15
                }
            ]
        },
        {
            "dayOfWeek": "Friday",
            "visistorCounts": 1283,
            "hours": [
                {
                    "hour": "09:00:00",
                    "visitorCounts": 54
                },
                {
                    "hour": "10:00:00",
                    "visitorCounts": 94
                },
                {
                    "hour": "11:00:00",
                    "visitorCounts": 125
                },
                {
                    "hour": "12:00:00",
                    "visitorCounts": 123
                },
                {
                    "hour": "13:00:00",
                    "visitorCounts": 140
                },
                {
                    "hour": "14:00:00",
                    "visitorCounts": 126
                },
                {
                    "hour": "15:00:00",
                    "visitorCounts": 124
                },
                {
                    "hour": "16:00:00",
                    "visitorCounts": 118
                },
                {
                    "hour": "17:00:00",
                    "visitorCounts": 114
                },
                {
                    "hour": "18:00:00",
                    "visitorCounts": 114
                },
                {
                    "hour": "19:00:00",
                    "visitorCounts": 92
                },
                {
                    "hour": "20:00:00",
                    "visitorCounts": 49
                },
                {
                    "hour": "21:00:00",
                    "visitorCounts": 12
                }
            ]
        },
        {
            "dayOfWeek": "Saturday",
            "visistorCounts": 1571,
            "hours": [
                {
                    "hour": "09:00:00",
                    "visitorCounts": 62
                },
                {
                    "hour": "10:00:00",
                    "visitorCounts": 136
                },
                {
                    "hour": "11:00:00",
                    "visitorCounts": 157
                },
                {
                    "hour": "12:00:00",
                    "visitorCounts": 172
                },
                {
                    "hour": "13:00:00",
                    "visitorCounts": 169
                },
                {
                    "hour": "14:00:00",
                    "visitorCounts": 172
                },
                {
                    "hour": "15:00:00",
                    "visitorCounts": 187
                },
                {
                    "hour": "16:00:00",
                    "visitorCounts": 162
                },
                {
                    "hour": "17:00:00",
                    "visitorCounts": 110
                },
                {
                    "hour": "18:00:00",
                    "visitorCounts": 111
                },
                {
                    "hour": "19:00:00",
                    "visitorCounts": 82
                },
                {
                    "hour": "20:00:00",
                    "visitorCounts": 43
                },
                {
                    "hour": "21:00:00",
                    "visitorCounts": 10
                }
            ]
        }

    ];

    tableData: any[] = [];
    hours: string[] = [];
    days: string[] = [];
    averagesByHour: number[] = [];
    averagesByDay: number[] = [];
    overallAverage: number = 0;

    currentView: ViewType = 'table';
    threshold: number = 15;

    private chartInstance: any = null;

    ngOnInit() {
        this.processData();
    }

    ngAfterViewInit() {
        if (this.currentView !== 'table') {
            setTimeout(() => this.renderChart(), 100);
        }
    }

    processData() {
        this.hours = [...new Set(this.rawData.flatMap(day => day.hours.map(h => h.hour)))].sort();

        this.days = this.rawData.map(day => day.dayOfWeek);

        this.tableData = this.hours.map(hour => {
            const row: any = { hour, values: {} as any, average: 0 };

            this.days.forEach(day => {
                const dayData = this.rawData.find(d => d.dayOfWeek === day);
                const hourData = dayData?.hours.find(h => h.hour === hour);
                row.values[day] = hourData?.visitorCounts || 0;
            });

            const rowValues = Object.values(row.values) as number[];
            row.average = rowValues.length > 0
                ? Math.round((rowValues.reduce((a, b) => a + b, 0) / rowValues.length) * 100) / 100
                : 0;

            this.averagesByHour.push(row.average);

            return row;
        });
        this.days.forEach(day => {
            const dayData = this.rawData.find(d => d.dayOfWeek === day);
            const dayTotal = dayData?.hours.reduce((sum, h) => sum + h.visitorCounts, 0) || 0;
            const dayAvg = dayData?.hours?.length && dayData?.hours?.length > 0 ? dayTotal / dayData?.hours?.length : 0;
            this.averagesByDay.push(Math.round(dayAvg * 100) / 100);
        });

        const allValues = this.tableData.flatMap(row => Object.values(row.values) as number[]);
        this.overallAverage = allValues.length > 0
            ? Math.round((allValues.reduce((a, b) => a + b, 0) / allValues.length) * 100) / 100
            : 0;

        const avgRow: any = {
            hour: 'AVERAGE',
            values: {} as any,
            average: this.overallAverage
        };
        this.days.forEach((day, index) => {
            avgRow.values[day] = this.averagesByDay[index];
        });
        this.tableData.push(avgRow);
    }

    isAboveThreshold(value: number, hourIndex?: number, isAverageRow: boolean = false): boolean {
        if (!value || value === 0) return false;

        let baseline: number;

        if (isAverageRow) {
            baseline = this.overallAverage;
        } else if (hourIndex !== undefined && hourIndex < this.averagesByHour.length) {
            baseline = this.averagesByHour[hourIndex];
        } else {
            baseline = this.overallAverage;
        }

        if (!baseline || baseline === 0) return false;

        const thresholdValue = baseline * (1 + this.threshold / 100);
        return value > thresholdValue;
    }

    formatHour(hour: string): string {
        if (hour === 'AVERAGE') return hour;
        const [h, m, s] = hour.split(':');
        const hourNum = parseInt(h);
        const period = hourNum >= 12 ? 'PM' : 'AM';
        const displayHour = hourNum > 12 ? hourNum - 12 : (hourNum === 0 ? 12 : hourNum);
        return `${displayHour}:${m} ${period}`;
    }

    changeView(view: ViewType) {
        this.currentView = view;
        if (view !== 'table') {
            setTimeout(() => this.renderChart(), 100);
        }
    }

    renderChart() {
        if (!this.chartContainer) return;

        let chartOptions: any;

        switch (this.currentView) {
            case 'line':
                chartOptions = this.getLineChartOptions();
                break;
            case 'column':
                chartOptions = this.getColumnChartOptions();
                break;
            case 'pie':
                chartOptions = this.getPieChartOptions();
                break;
            default:
                return;
        }

        if (this.chartInstance) {
            this.chartInstance.destroy();
        }

        this.chartInstance = Highcharts.chart(this.chartContainer.nativeElement, chartOptions);
    }

    getLineChartOptions(): any {
        const series = this.days.map(day => ({
            name: day,
            data: this.tableData
                .filter(row => row.hour !== 'AVERAGE')
                .map(row => row.values[day] || 0),
            type: 'line'
        }));

        return {
            chart: { type: 'line' },
            title: { text: 'Visitor Counts by Hour - Line Chart' },
            xAxis: {
                categories: this.tableData
                    .filter(row => row.hour !== 'AVERAGE')
                    .map(row => this.formatHour(row.hour))
            },
            yAxis: { title: { text: 'Visitor Count' } },
            series: series,
            legend: { enabled: true }
        };
    }

    getColumnChartOptions(): any {
        const series = this.days.map(day => ({
            name: day,
            data: this.tableData
                .filter(row => row.hour !== 'AVERAGE')
                .map(row => row.values[day] || 0),
            type: 'column'
        }));

        return {
            chart: { type: 'column' },
            title: { text: 'Visitor Counts by Hour - Column Chart' },
            xAxis: {
                categories: this.tableData
                    .filter(row => row.hour !== 'AVERAGE')
                    .map(row => this.formatHour(row.hour))
            },
            yAxis: { title: { text: 'Visitor Count' } },
            series: series,
            legend: { enabled: true }
        };
    }

    getPieChartOptions(): any {
        const data = this.rawData.map(day => ({
            name: day.dayOfWeek,
            y: day.visistorCounts
        }));

        return {
            chart: { type: 'pie' },
            title: { text: 'Total Visitors by Day - Pie Chart' },
            series: [{
                name: 'Visitors',
                data: data
            }],
            plotOptions: {
                pie: {
                    allowPointSelect: true,
                    cursor: 'pointer',
                    dataLabels: {
                        enabled: true,
                        format: '<b>{point.name}</b>: {point.y} ({point.percentage:.1f}%)'
                    }
                }
            }
        };
    }

    getCellClass(value: number, rowHour: string, hourIndex?: number): string {
        const isAverageRow = rowHour === 'AVERAGE';
        return this.isAboveThreshold(value, hourIndex, isAverageRow) ? 'highlight' : '';
    }

    onNavigateToVideo() {
        this.navigateToVideo.emit();
    }
}

