import { deviceKinds, deviceTypes } from '../data/deviceOptions';

export type TDeviceType = (typeof deviceTypes)[number];
export type TDeviceKind = (typeof deviceKinds)[number]['value'];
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
