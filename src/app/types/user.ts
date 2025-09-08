export interface IUser {
    _id: string;
    lastName: string;
    firstName: string;
    middleName: string;
    address: string;
    phone: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
}

export interface IUserFromApi {
    _id: string;
    lastName: string;
    firstName: string;
    middleName: string;
    address: string;
    phone: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
}

export interface IUserApiResponse {
    success: boolean;
    data: IUserFromApi[];
}

export interface IUserDetailApiResponse {
    success: boolean;
    data: IUserFromApi | null;
    token?: string;
}