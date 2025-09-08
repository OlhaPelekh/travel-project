import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Booking } from './pages/booking/booking';
import { TourInfo } from './pages/tour-info/tour-info';
import { SignIn } from './pages/signin/signin';
import { SignUp } from './pages/signup/signup';
import { UserInfo } from './pages/user-info/user-info';
import { AuthGuard } from './guards/auth.guard';
import { GuestGuard } from './guards/guest.guard';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'booking', component: Booking, canActivate: [AuthGuard] },
    { path: 'tour/:id', component: TourInfo },
    { path: 'user', component: UserInfo, canActivate: [AuthGuard] },
    { path: 'signin', component: SignIn, canActivate: [GuestGuard] },
    { path: 'signup', component: SignUp, canActivate: [GuestGuard] },
    { path: '**', redirectTo: '' }
];
