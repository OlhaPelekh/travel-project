export interface ITicket {
    _id: string;
    tourId: string;
    userId: string,
    dateDeparture: Date,
    quantity: Number,
    discount: Number
}

export interface ITicketFromApi {
    _id: string;
    tourId: string;
    userId: string,
    dateDeparture: Date,
    quantity: Number,
    discount: Number
}

export interface ITicketApiResponse {
    success: boolean;
    data: ITicketFromApi[];
}

export interface ITicketDetailApiResponse {
    success: boolean;
    data: ITicketFromApi | null;
}