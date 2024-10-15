export const emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
export const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])[a-zA-Z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,}$/;
export const verificationCodeRegex = /^\d{7}$/;
export const phoneRegex = /^\d{10}$/;
export const nameRegex = /^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]{3,}$/;
export const streetNameRegex = /^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]{3,}$/;
export const cityRegex = /^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]{3,}$/;
export const stateRegex = /^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]{3,}$/;

export const streetNumberRegex = /^\d{1,}$/;
export const postalCodeRegex = /^\d{5}$/;

