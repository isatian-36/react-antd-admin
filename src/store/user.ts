import type { UserInfoType } from "#src/api/user/types";
import { fetchUserInfo } from "#src/api/user";

import { create } from "zustand";

const initialState: UserState = {
	id: "",
	avatar: "",
	username: "",
	email: "",
	phoneNumber: "",
	description: "",
	roles: [],
};

type UserState = UserInfoType;

interface UserAction {
	getUserInfo: () => Promise<UserInfoType>
	setUserInfo: (userInfo: UserInfoType) => void
	hasRole: (role: string) => boolean
	reset: () => void
};

export const useUserStore = create<UserState & UserAction>()(

	(set, get) => ({
		...initialState,

		getUserInfo: async () => {
			const response = await fetchUserInfo();
			set({
				...response.result,
			});
			return response.result;
		},

		setUserInfo: (userInfo) => {
			set({
				...userInfo,
			});
		},

		hasRole: role => get().roles.includes(role),

		reset: () => {
			return set({
				...initialState,
			});
		},

	}),

);
