export type TDeviceType = 'Windows' | 'Android' | 'iOS';
export type TDeviceKind = 'phone' | 'pc' | 'tablet';
export type TGender = 'female' | 'male';

export interface IUser {
	name: string;
	email: string;
	gender: TGender;
}

export interface ISubscription {
	isActive: boolean;
	expiresAt: string;
}

export interface IDevice {
	id: number;
	name: string;
	type: TDeviceType;
	kind: TDeviceKind;
}
