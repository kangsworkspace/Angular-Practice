import { Routes } from '@angular/router';
import { Stopwatch } from './section/stopwatch/stopwatch';
import { Clock } from './section/clock/clock';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'stopwatch',
        pathMatch: 'full'
    },
    {
        path: 'stopwatch',
        component: Stopwatch
    },
    {
        path: 'clock',
        component: Clock
    }
];