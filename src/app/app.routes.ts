import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Booking } from './pages/booking/booking';
import { TourInfo } from './pages/tour-info/tour-info';
import { SignIn } from './pages/signin/signin';
import { SignUp } from './pages/signup/signup';
import { UserInfo } from './pages/user-info/user-info';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'booking', component: Booking },
    { path: ':id', component: TourInfo },
    { path: 'user', component: UserInfo },
    { path: 'signin', component: SignIn },
    { path: 'signup', component: SignUp },
    { path: '**', redirectTo: '' }
];
