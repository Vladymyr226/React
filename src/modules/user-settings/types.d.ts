declare namespace UserSettingsModule {
  export interface UserSettingsForm {
    id?: string;
    avatar: string;
    fullname: string;
    currentPassword: string;
    newPassword: string;
    newPasswordConfirm: string;
  }

  export interface UserFormStore {
    loading: boolean;
    error: Error | null;
    data: UserFormData;
    loadingUpdate: boolean;
  }

  export interface UserFormData {
    avatar: string;
    email?: string;
    id: string;
    name: string;
    currentPassword?: string;
    newPassword?: string;
  }
}
