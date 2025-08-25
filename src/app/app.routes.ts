import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Booking} from './pages/booking/booking';
import { TripInfo } from './pages/trip-info/trip-info';
import { SignIn } from './pages/signin/signin';
import { SignUp } from './pages/signup/signup';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'booking', component: Booking },
    { path: 'info', component: TripInfo },
    { path: 'signin', component: SignIn },
    { path: 'signup', component: SignUp },
    { path: '**', redirectTo: '' }
];
