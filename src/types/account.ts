export type TDeviceType = 'Windows' | 'Android' | 'iOS';

export interface IUser {
	name: string;
	email: string;
}

export interface ISubscription {
	isActive: boolean;
	expiresAt: string;
}

export interface IDevice {
	id: number;
	name: string;
	type: TDeviceType;
}
